package com.vcolor.user.service;

import com.vcolor.common.exception.BusinessException;
import com.vcolor.common.exception.ErrorCode;
import com.vcolor.user.dto.UserProfileResponse;
import com.vcolor.user.entity.User;
import com.vcolor.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserRepository userRepository;

    @Transactional(readOnly = true)
    public UserProfileResponse getCurrentUserProfile(String email) {
        User user = userRepository.findByEmailIgnoreCase(email)
                .orElseThrow(() -> new BusinessException(ErrorCode.NOT_FOUND, "Không tìm thấy người dùng."));
        if (!user.isActive()) {
            throw new BusinessException(ErrorCode.FORBIDDEN, "Tài khoản đã bị vô hiệu hóa.");
        }
        return UserProfileResponse.from(user);
    }
}
