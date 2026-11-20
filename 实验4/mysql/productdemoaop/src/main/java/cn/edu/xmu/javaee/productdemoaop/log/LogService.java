package cn.edu.xmu.javaee.productdemoaop.log;

import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Locale;
import java.util.Set;

@Service
public class LogService {
    private static final Set<String> LEVELS = Set.of("TRACE", "DEBUG", "INFO", "WARN", "ERROR");
    private final AppLogRepository repository;

    public LogService(AppLogRepository repository) {
        this.repository = repository;
    }

    @Transactional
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
        AppLogEntity entity = new AppLogEntity(id, blankToNull(request.traceId()), level,
                request.source().trim(), request.message(), blankToNull(clientIp), createdAt);
        try {
            repository.saveAndFlush(entity);
        } catch (org.springframework.dao.DataIntegrityViolationException ex) {
            throw new LogApiException(HttpStatus.CONFLICT, 4, "DUPLICATE_LOG_ID");
        }
        return toView(entity);
    }

    @Transactional(readOnly = true)
    public LogModel.Page query(String level, Instant from, Instant to, int page, int size) {
        if (page < 0 || size < 1 || size > 100 || (from != null && to != null && from.isAfter(to))) {
            throw invalid("invalid pagination or time range");
        }
        String normalizedLevel = level == null || level.isBlank() ? null : normalizeLevel(level);
        Specification<AppLogEntity> spec = (root, query, cb) -> {
            var predicate = cb.conjunction();
            if (normalizedLevel != null) {
                predicate = cb.and(predicate, cb.equal(root.get("level"), normalizedLevel));
            }
            if (from != null) {
                predicate = cb.and(predicate, cb.greaterThanOrEqualTo(root.get("createdAt"), from));
            }
            if (to != null) {
                predicate = cb.and(predicate, cb.lessThanOrEqualTo(root.get("createdAt"), to));
            }
            return predicate;
        };
        var pageable = PageRequest.of(page, size,
                Sort.by(Sort.Order.desc("createdAt"), Sort.Order.desc("id")));
        var result = repository.findAll(spec, pageable);
        return new LogModel.Page(result.getContent().stream().map(this::toView).toList(),
                result.getTotalElements(), page, size);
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

    private LogModel.View toView(AppLogEntity entity) {
        return new LogModel.View(entity.getId(), entity.getTraceId(), entity.getLevel(),
                entity.getSource(), entity.getMessage(), entity.getClientIp(), entity.getCreatedAt());
    }

    private static String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }

    private static LogApiException invalid(String message) {
        return new LogApiException(HttpStatus.BAD_REQUEST, 3, message);
    }
}
