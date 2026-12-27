package com.vcolor.auth.controller;

import com.vcolor.auth.dto.AuthResponse;
import com.vcolor.auth.service.AuthService;
import com.vcolor.common.config.CorsProperties;
import com.vcolor.common.config.JwtProperties;
import com.vcolor.common.config.SecurityConfig;
import com.vcolor.common.exception.GlobalExceptionHandler;
import com.vcolor.common.util.JwtAuthenticationFilter;
import com.vcolor.common.util.JwtTokenProvider;
import com.vcolor.user.dto.UserProfileResponse;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(AuthController.class)
@Import({SecurityConfig.class, GlobalExceptionHandler.class, JwtTokenProvider.class, JwtAuthenticationFilter.class})
@EnableConfigurationProperties({JwtProperties.class, CorsProperties.class})
class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockitoBean
    private AuthService authService;

    @Test
    void registerReturnsCreatedOnValidRequest() throws Exception {
        AuthResponse response = AuthResponse.of(
                "jwt-token",
                3_600_000L,
                new UserProfileResponse(1L, "linh@vcolor.vn", "Thảo Linh", "USER", Instant.now())
        );
        when(authService.register(any())).thenReturn(response);

        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"fullName":"Thảo Linh","email":"linh@vcolor.vn","password":"secret123"}
                                """))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.accessToken").value("jwt-token"))
                .andExpect(jsonPath("$.user.email").value("linh@vcolor.vn"));
    }

    @Test
    void registerReturnsValidationErrorOnInvalidPayload() throws Exception {
        mockMvc.perform(post("/api/v1/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"fullName":"A","email":"invalid-email","password":"123"}
                                """))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.code").value("VALIDATION_ERROR"))
                .andExpect(jsonPath("$.message").isNotEmpty());
    }

    @Test
    void loginReturnsOkOnValidCredentials() throws Exception {
        AuthResponse response = AuthResponse.of(
                "jwt-token",
                3_600_000L,
                new UserProfileResponse(1L, "linh@vcolor.vn", "Thảo Linh", "USER", Instant.now())
        );
        when(authService.login(any())).thenReturn(response);

        mockMvc.perform(post("/api/v1/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {"email":"linh@vcolor.vn","password":"secret123"}
                                """))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.accessToken").value("jwt-token"));
    }
}
