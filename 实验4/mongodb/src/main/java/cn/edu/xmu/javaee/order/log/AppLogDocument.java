package cn.edu.xmu.javaee.order.log;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.index.CompoundIndex;
import org.springframework.data.mongodb.core.index.Indexed;
import org.springframework.data.mongodb.core.mapping.Document;

import java.time.Instant;

@Document(collection = "app_log")
@CompoundIndex(name = "idx_app_log_level_created_at", def = "{'level': 1, 'createdAt': -1}")
public class AppLogDocument {
    @Id
    private String id;

    private String traceId;
    private String level;
    private String source;
    private String message;
    private String clientIp;

    @Indexed(name = "idx_app_log_created_at")
    private Instant createdAt;

    public AppLogDocument() {
    }

    public AppLogDocument(String id, String traceId, String level, String source,
                          String message, String clientIp, Instant createdAt) {
        this.id = id;
        this.traceId = traceId;
        this.level = level;
        this.source = source;
        this.message = message;
        this.clientIp = clientIp;
        this.createdAt = createdAt;
    }

    public String getId() {
        return id;
    }

    public String getTraceId() {
        return traceId;
    }

    public String getLevel() {
        return level;
    }

    public String getSource() {
        return source;
    }

    public String getMessage() {
        return message;
    }

    public String getClientIp() {
        return clientIp;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
