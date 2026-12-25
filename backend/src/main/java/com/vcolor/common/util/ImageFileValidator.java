package com.vcolor.common.util;

import com.vcolor.common.exception.BusinessException;
import com.vcolor.common.exception.ErrorCode;

/**
 * Validates uploaded image bytes by magic signature rather than file extension alone.
 */
public final class ImageFileValidator {

    private ImageFileValidator() {
    }

    public static void validateImageBytes(byte[] bytes) {
        if (bytes == null || bytes.length < 12) {
            throw new BusinessException(ErrorCode.INVALID_IMAGE);
        }
        if (!isJpeg(bytes) && !isPng(bytes) && !isWebp(bytes)) {
            throw new BusinessException(ErrorCode.INVALID_IMAGE);
        }
    }

    private static boolean isJpeg(byte[] b) {
        return (b[0] & 0xFF) == 0xFF
                && (b[1] & 0xFF) == 0xD8
                && (b[2] & 0xFF) == 0xFF;
    }

    private static boolean isPng(byte[] b) {
        return (b[0] & 0xFF) == 0x89
                && b[1] == 0x50
                && b[2] == 0x4E
                && b[3] == 0x47
                && b[4] == 0x0D
                && b[5] == 0x0A
                && b[6] == 0x1A
                && b[7] == 0x0A;
    }

    private static boolean isWebp(byte[] b) {
        return b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
                && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P';
    }
}
