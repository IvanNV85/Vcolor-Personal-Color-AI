package com.vcolor.user.service;

import com.vcolor.common.exception.BusinessException;
import com.vcolor.common.exception.ErrorCode;
import com.vcolor.user.dto.UserProfileResponse;
import com.vcolor.user.entity.User;
import com.vcolor.user.repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class UserServiceTest {

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private UserService userService;

    @Test
    void getCurrentUserProfileReturnsUserDto() {
        User user = new User("linh@vcolor.vn", "hashed", "Thảo Linh", "USER");
        when(userRepository.findByEmailIgnoreCase("linh@vcolor.vn")).thenReturn(Optional.of(user));

        UserProfileResponse profile = userService.getCurrentUserProfile("linh@vcolor.vn");

        assertEquals("linh@vcolor.vn", profile.email());
        assertEquals("Thảo Linh", profile.fullName());
        assertEquals("USER", profile.role());
    }

    @Test
    void getCurrentUserProfileThrowsNotFoundWhenMissing() {
        when(userRepository.findByEmailIgnoreCase("missing@vcolor.vn")).thenReturn(Optional.empty());

        BusinessException ex = assertThrows(BusinessException.class, () ->
                userService.getCurrentUserProfile("missing@vcolor.vn")
        );

        assertEquals(ErrorCode.NOT_FOUND, ex.getErrorCode());
    }
}
