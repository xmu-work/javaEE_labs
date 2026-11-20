package cn.edu.xmu.javaee.productdemoaop.log;

import org.junit.jupiter.api.Test;

import java.time.Instant;

import static org.assertj.core.api.Assertions.assertThatThrownBy;

class LogServiceTest {
    @Test
    void rejectsUnsupportedLevelBeforePersistence() {
        LogService service = new LogService(null);
        LogModel.Request request = new LogModel.Request(
                "01JY8Z8PZ2V9K7E6Q5R4S3T2V1", null, "FATAL",
                "jmeter", "test", "127.0.0.1", Instant.EPOCH);
        assertThatThrownBy(() -> service.create(request, "127.0.0.1"))
                .isInstanceOf(LogApiException.class)
                .hasMessageContaining("level must be");
    }
}
