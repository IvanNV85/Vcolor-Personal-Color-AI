package com.vcolor.common.util;

import com.vcolor.common.exception.BusinessException;
import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertThrows;

class ImageFileValidatorTest {

    @Test
    void acceptsValidJpegPngAndWebpHeaders() {
        byte[] jpeg = new byte[]{(byte) 0xFF, (byte) 0xD8, (byte) 0xFF, (byte) 0xE0, 0, 0, 0, 0, 0, 0, 0, 0};
        byte[] png = new byte[]{(byte) 0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, 0, 0, 0, 0};
        byte[] webp = new byte[]{'R', 'I', 'F', 'F', 0, 0, 0, 0, 'W', 'E', 'B', 'P'};

        assertDoesNotThrow(() -> ImageFileValidator.validateImageBytes(jpeg));
        assertDoesNotThrow(() -> ImageFileValidator.validateImageBytes(png));
        assertDoesNotThrow(() -> ImageFileValidator.validateImageBytes(webp));
    }

    @Test
    void rejectsNullShortOrNonImagePayload() {
        assertThrows(BusinessException.class, () -> ImageFileValidator.validateImageBytes(null));
        assertThrows(BusinessException.class, () -> ImageFileValidator.validateImageBytes(new byte[]{1, 2, 3}));
        byte[] fakePng = "not-an-image-payload".getBytes();
        assertThrows(BusinessException.class, () -> ImageFileValidator.validateImageBytes(fakePng));
    }
}
