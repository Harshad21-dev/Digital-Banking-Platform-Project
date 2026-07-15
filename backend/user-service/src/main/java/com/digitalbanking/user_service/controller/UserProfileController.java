package com.digitalbanking.user_service.controller;

import com.digitalbanking.user_service.dto.UserProfileRequest;
import com.digitalbanking.user_service.dto.UserProfileResponse;
import com.digitalbanking.user_service.service.UserProfileService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserProfileController {

    private final UserProfileService userProfileService;

    public UserProfileController(UserProfileService userProfileService) {
        this.userProfileService = userProfileService;
    }

    @PostMapping("/profile")
    public ResponseEntity<UserProfileResponse> createOrUpdateProfile(
            Authentication authentication,
            @RequestBody UserProfileRequest request
    ) {
        String email = authentication.getName();
        return ResponseEntity.ok(userProfileService.createOrUpdateProfile(email, request));
    }

    @GetMapping("/profile")
    public ResponseEntity<UserProfileResponse> getProfile(
            Authentication authentication
    ) {
        String email = authentication.getName();
        return ResponseEntity.ok(userProfileService.getProfile(email));
    }

}