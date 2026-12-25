package com.vcolor.common.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "vcolor.security.jwt")
public record JwtProperties(
        String secret,
        long expirationMs
) {
}
