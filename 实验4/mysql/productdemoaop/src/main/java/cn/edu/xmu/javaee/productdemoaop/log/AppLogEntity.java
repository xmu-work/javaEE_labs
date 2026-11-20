package cn.edu.xmu.javaee.productdemoaop.log;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.time.Instant;

@Entity
@Table(name = "app_log")
public class AppLogEntity {
    @Id
    @Column(name = "id", nullable = false, length = 26)
    private String id;

    @Column(name = "trace_id", length = 64)
    private String traceId;

    @Column(name = "level", nullable = false, length = 10)
    private String level;

    @Column(name = "source", nullable = false, length = 128)
    private String source;

    @Column(name = "message", nullable = false, length = 4096)
    private String message;

    @Column(name = "client_ip", length = 45)
    private String clientIp;

    @Column(name = "created_at", nullable = false, columnDefinition = "DATETIME(6)")
    private Instant createdAt;

    public AppLogEntity() {
    }

    public AppLogEntity(String id, String traceId, String level, String source,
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
