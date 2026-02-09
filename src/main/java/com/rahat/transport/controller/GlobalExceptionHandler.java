package com.rahat.transport.controller;

import com.rahat.transport.dto.ErrorResponse;
import com.rahat.transport.exception.DataAccessException;
import com.rahat.transport.exception.NotFoundException;
import com.rahat.transport.exception.ValidationException;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ValidationException.class)
    @ResponseStatus(HttpStatus.BAD_REQUEST)
    public ErrorResponse handleValidation(ValidationException e) {
        return new ErrorResponse(e.getMessage());
    }

    @ExceptionHandler(NotFoundException.class)
    @ResponseStatus(HttpStatus.NOT_FOUND)
    public ErrorResponse handleNotFound(NotFoundException e) {
        return new ErrorResponse(e.getMessage());
    }

    @ExceptionHandler(DataAccessException.class)
    @ResponseStatus(HttpStatus.INTERNAL_SERVER_ERROR)
    public ErrorResponse handleData(DataAccessException e) {
        // Return the actual cause message if available, otherwise generic
        String message = e.getCause() != null ? e.getCause().getMessage() : e.getMessage();
        return new ErrorResponse("Database error: " + message);
    }
}
