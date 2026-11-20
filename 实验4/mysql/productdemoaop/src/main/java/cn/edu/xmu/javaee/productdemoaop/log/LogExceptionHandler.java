package cn.edu.xmu.javaee.productdemoaop.log;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice(assignableTypes = LogController.class)
public class LogExceptionHandler {
    @ExceptionHandler(LogApiException.class)
    public ResponseEntity<LogModel.Response<Void>> handleApi(LogApiException ex) {
        return ResponseEntity.status(ex.getStatus())
                .body(new LogModel.Response<>(ex.getErrno(), ex.getMessage(), null));
    }

    @ExceptionHandler({MethodArgumentNotValidException.class, HttpMessageNotReadableException.class,
            IllegalArgumentException.class})
    public ResponseEntity<LogModel.Response<Void>> handleInvalid(Exception ex) {
        return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                .body(new LogModel.Response<>(3, "INVALID_LOG", null));
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<LogModel.Response<Void>> handleUnexpected(Exception ex) {
        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(new LogModel.Response<>(2, "INTERNAL_ERROR", null));
    }
}
