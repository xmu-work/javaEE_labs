package cn.edu.xmu.javaee.productdemoaop.log;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.Instant;
import java.util.List;

public final class LogModel {

    private LogModel() {
    }

    public record Request(
            @Size(max = 26) String id,
            @Size(max = 64) String traceId,
            @NotBlank @Size(max = 10) String level,
            @NotBlank @Size(max = 128) String source,
            @NotBlank @Size(max = 4096) String message,
            @Size(max = 45) String clientIp,
            Instant createdAt
    ) {
    }

    public record View(
            String id,
            String traceId,
            String level,
            String source,
            String message,
            String clientIp,
            Instant createdAt
    ) {
    }

    public record Page(List<View> list, long total, int page, int size) {
    }

    public record Response<T>(int errno, String errmsg, T data) {
        public static <T> Response<T> ok(T data) {
            return new Response<>(0, "OK", data);
        }
    }
}
