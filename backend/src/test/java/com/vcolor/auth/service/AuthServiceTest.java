package com.vcolor.auth.service;

import com.vcolor.auth.dto.AuthResponse;
import com.vcolor.auth.dto.LoginRequest;
import com.vcolor.auth.dto.RegisterRequest;
import com.vcolor.common.config.JwtProperties;
import com.vcolor.common.exception.BusinessException;
import com.vcolor.common.exception.ErrorCode;
import com.vcolor.common.util.JwtTokenProvider;
import com.vcolor.user.entity.User;
import com.vcolor.user.repository.UserRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.ArgumentCaptor;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNotEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    private final PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
    private final JwtProperties jwtProperties = new JwtProperties("test-secret-key-at-least-32-characters-long", 3_600_000L);
    private final JwtTokenProvider jwtTokenProvider = new JwtTokenProvider(jwtProperties);

    private AuthService authService;

    @BeforeEach
    void setUp() {
        authService = new AuthService(userRepository, passwordEncoder, jwtTokenProvider, jwtProperties);
    }

    @Test
    void registerHashesPasswordNormalizesEmailAndReturnsToken() {
        when(userRepository.existsByEmailIgnoreCase("linh@vcolor.vn")).thenReturn(false);
        when(userRepository.save(any(User.class))).thenAnswer(inv -> inv.getArgument(0));

        AuthResponse response = authService.register(
                new RegisterRequest("  Nguyễn Thảo Linh  ", "  Linh@VColor.vn ", "secret123")
        );

        ArgumentCaptor<User> captor = ArgumentCaptor.forClass(User.class);
        verify(userRepository).save(captor.capture());
        User saved = captor.getValue();

        assertEquals("linh@vcolor.vn", saved.getEmail());
        assertEquals("Nguyễn Thảo Linh", saved.getFullName());
        assertNotEquals("secret123", saved.getPasswordHash());
        assertTrue(passwordEncoder.matches("secret123", saved.getPasswordHash()));
        assertEquals("Bearer", response.tokenType());
        assertTrue(jwtTokenProvider.isValid(response.accessToken()));
        assertEquals("linh@vcolor.vn", response.user().email());
    }

    @Test
    void registerThrowsConflictWhenEmailAlreadyExists() {
        when(userRepository.existsByEmailIgnoreCase("linh@vcolor.vn")).thenReturn(true);

        BusinessException ex = assertThrows(BusinessException.class, () ->
                authService.register(new RegisterRequest("Thảo Linh", "linh@vcolor.vn", "secret123"))
        );

        assertEquals(ErrorCode.CONFLICT, ex.getErrorCode());
    }

    @Test
    void loginReturnsTokenWhenCredentialsAreValid() {
        User user = new User("linh@vcolor.vn", passwordEncoder.encode("secret123"), "Thảo Linh", "USER");
        when(userRepository.findByEmailIgnoreCase("linh@vcolor.vn")).thenReturn(Optional.of(user));

        AuthResponse response = authService.login(new LoginRequest("LINH@vcolor.vn", "secret123"));

        assertTrue(jwtTokenProvider.isValid(response.accessToken()));
        assertEquals("linh@vcolor.vn", response.user().email());
    }

    @Test
    void loginThrowsUnauthorizedWhenPasswordIsWrong() {
        User user = new User("linh@vcolor.vn", passwordEncoder.encode("secret123"), "Thảo Linh", "USER");
        when(userRepository.findByEmailIgnoreCase("linh@vcolor.vn")).thenReturn(Optional.of(user));

        BusinessException ex = assertThrows(BusinessException.class, () ->
                authService.login(new LoginRequest("linh@vcolor.vn", "wrongpass"))
        );

        assertEquals(ErrorCode.UNAUTHORIZED, ex.getErrorCode());
    }
}
