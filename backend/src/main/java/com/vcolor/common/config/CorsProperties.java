package com.vcolor.common.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.List;

@ConfigurationProperties(prefix = "vcolor.security.cors")
public record CorsProperties(
        List<String> allowedOrigins
) {
}
