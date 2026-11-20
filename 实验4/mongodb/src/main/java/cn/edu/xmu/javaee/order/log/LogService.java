package cn.edu.xmu.javaee.order.log;

import org.springframework.dao.DuplicateKeyException;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.Set;

@Service
public class LogService {
    private static final Set<String> LEVELS = Set.of("TRACE", "DEBUG", "INFO", "WARN", "ERROR");
    private final AppLogRepository repository;
    private final MongoTemplate mongoTemplate;

    public LogService(AppLogRepository repository, MongoTemplate mongoTemplate) {
        this.repository = repository;
        this.mongoTemplate = mongoTemplate;
    }

    public LogModel.View create(LogModel.Request request, String remoteAddress) {
        String level = normalizeLevel(request.level());
        String id = request.id() == null || request.id().isBlank() ? Ulid.next() : request.id().trim();
        if (!Ulid.isValid(id)) {
            throw invalid("id must be a 26-character ULID");
        }
        if (repository.existsById(id)) {
            throw new LogApiException(HttpStatus.CONFLICT, 4, "DUPLICATE_LOG_ID");
        }
        String clientIp = request.clientIp() == null || request.clientIp().isBlank()
                ? remoteAddress : request.clientIp().trim();
        Instant createdAt = request.createdAt() == null
                ? Instant.now().truncatedTo(ChronoUnit.MICROS) : request.createdAt();
        AppLogDocument document = new AppLogDocument(id, blankToNull(request.traceId()), level,
                request.source().trim(), request.message(), blankToNull(clientIp), createdAt);
        try {
            repository.insert(document);
        } catch (DuplicateKeyException ex) {
            throw new LogApiException(HttpStatus.CONFLICT, 4, "DUPLICATE_LOG_ID");
        }
        return toView(document);
    }

    public LogModel.Page query(String level, Instant from, Instant to, int page, int size) {
        if (page < 0 || size < 1 || size > 100 || (from != null && to != null && from.isAfter(to))) {
            throw invalid("invalid pagination or time range");
        }
        String normalizedLevel = level == null || level.isBlank() ? null : normalizeLevel(level);
        List<Criteria> criteria = new ArrayList<>();
        if (normalizedLevel != null) {
            criteria.add(Criteria.where("level").is(normalizedLevel));
        }
        if (from != null) {
            criteria.add(Criteria.where("createdAt").gte(from));
        }
        if (to != null) {
            criteria.add(Criteria.where("createdAt").lte(to));
        }
        Criteria combined = criteria.isEmpty() ? new Criteria() : new Criteria().andOperator(criteria);
        long total = mongoTemplate.count(new Query(combined), AppLogDocument.class);
        Query listQuery = new Query(combined).with(PageRequest.of(page, size,
                Sort.by(Sort.Order.desc("createdAt"), Sort.Order.desc("_id"))));
        List<LogModel.View> list = mongoTemplate.find(listQuery, AppLogDocument.class)
                .stream().map(this::toView).toList();
        return new LogModel.Page(list, total, page, size);
    }

    private String normalizeLevel(String level) {
        if (level == null) {
            throw invalid("level is required");
        }
        String normalized = level.trim().toUpperCase(Locale.ROOT);
        if (!LEVELS.contains(normalized)) {
            throw invalid("level must be TRACE, DEBUG, INFO, WARN or ERROR");
        }
        return normalized;
    }

    private LogModel.View toView(AppLogDocument document) {
        return new LogModel.View(document.getId(), document.getTraceId(), document.getLevel(),
                document.getSource(), document.getMessage(), document.getClientIp(), document.getCreatedAt());
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private static LogApiException invalid(String message) {
        return new LogApiException(HttpStatus.BAD_REQUEST, 3, message);
    }
}
