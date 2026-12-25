package com.vcolor.common.response;

/**
 * Standard API error payload matching {code, message}.
 */
public record ErrorResponse(String code, String message) {
}
