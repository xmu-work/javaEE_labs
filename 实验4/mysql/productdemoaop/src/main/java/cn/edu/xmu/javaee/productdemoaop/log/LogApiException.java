package cn.edu.xmu.javaee.productdemoaop.log;

import org.springframework.http.HttpStatus;

public class LogApiException extends RuntimeException {
    private final HttpStatus status;
    private final int errno;

    public LogApiException(HttpStatus status, int errno, String message) {
        super(message);
        this.status = status;
        this.errno = errno;
    }

    public HttpStatus getStatus() {
        return status;
    }

    public int getErrno() {
        return errno;
    }
}
