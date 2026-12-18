package com.example.exceptions;
import com.example.dtos.Response;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Response> HandleAllUnknownExceptions(Exception ex){
    Response response = Response.builder()
            .status(HttpStatus.INTERNAL_SERVER_ERROR.value())
            .message(ex.getMessage())
            .build();

            return new ResponseEntity<>(response,HttpStatus.INTERNAL_SERVER_ERROR);
    }

}