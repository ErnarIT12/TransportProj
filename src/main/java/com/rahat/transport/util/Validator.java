package com.rahat.transport.util;

import com.rahat.transport.exception.ValidationException;

public interface Validator {

    default void requireNonBlank(String value, String field) {
        if (value == null || value.trim().isEmpty()) {
            throw new ValidationException(field + " is required");
        }
    }

    static void requirePositive(int value, String field) {
        if (value <= 0) {
            throw new ValidationException(field + " must be > 0");
        }
    }
}
