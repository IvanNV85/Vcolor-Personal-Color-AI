package com.vcolor.user.controller;

import com.vcolor.common.config.CorsProperties;
import com.vcolor.common.config.JwtProperties;
import com.vcolor.common.config.SecurityConfig;
import com.vcolor.common.exception.GlobalExceptionHandler;
import com.vcolor.common.util.JwtAuthenticationFilter;
import com.vcolor.common.util.JwtTokenProvider;
import com.vcolor.user.dto.UserProfileResponse;
import com.vcolor.user.service.UserService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.boot.webmvc.test.autoconfigure.WebMvcTest;
import org.springframework.context.annotation.Import;
import org.springframework.http.HttpHeaders;
import org.springframework.test.context.bean.override.mockito.MockitoBean;
import org.springframework.test.web.servlet.MockMvc;

import java.time.Instant;

import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(UserController.class)
@Import({SecurityConfig.class, GlobalExceptionHandler.class, JwtTokenProvider.class, JwtAuthenticationFilter.class})
@EnableConfigurationProperties({JwtProperties.class, CorsProperties.class})
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @MockitoBean
    private UserService userService;

    @Test
    void getCurrentUserRejectsUnauthenticatedRequest() throws Exception {
        mockMvc.perform(get("/api/v1/users/me"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.code").value("UNAUTHORIZED"));
    }

    @Test
    void getCurrentUserReturnsProfileWithValidJwt() throws Exception {
        String token = jwtTokenProvider.generateToken("linh@vcolor.vn");
        when(userService.getCurrentUserProfile("linh@vcolor.vn"))
                .thenReturn(new UserProfileResponse(1L, "linh@vcolor.vn", "Thảo Linh", "USER", Instant.now()));

        mockMvc.perform(get("/api/v1/users/me")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer " + token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("linh@vcolor.vn"))
                .andExpect(jsonPath("$.fullName").value("Thảo Linh"));
    }
}
