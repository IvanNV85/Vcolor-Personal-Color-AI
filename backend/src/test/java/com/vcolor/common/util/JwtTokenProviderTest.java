package com.vcolor.common.util;

import com.vcolor.common.config.JwtProperties;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class JwtTokenProviderTest {

    private final JwtTokenProvider provider = new JwtTokenProvider(
            new JwtProperties("test-secret-key-at-least-32-characters-long", 60_000L)
    );

    @Test
    void generatesAndValidatesToken() {
        String token = provider.generateToken("user@vcolor.vn");
        assertTrue(provider.isValid(token));
        assertEquals("user@vcolor.vn", provider.extractSubject(token));
    }

    @Test
    void rejectsTamperedToken() {
        String token = provider.generateToken("user@vcolor.vn") + "tampered";
        assertFalse(provider.isValid(token));
    }
}
