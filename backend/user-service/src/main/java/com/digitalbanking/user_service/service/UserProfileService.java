package com.digitalbanking.user_service.service;

import com.digitalbanking.user_service.dto.UserProfileRequest;
import com.digitalbanking.user_service.dto.UserProfileResponse;
import com.digitalbanking.user_service.entity.UserProfile;
import com.digitalbanking.user_service.repository.UserProfileRepository;

import org.springframework.stereotype.Service;

@Service
public class UserProfileService {

    private final UserProfileRepository userProfileRepository;

    public UserProfileService(UserProfileRepository userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }

    public UserProfileResponse createOrUpdateProfile(String email, UserProfileRequest request) {

        UserProfile profile = userProfileRepository.findByEmail(email)
                .orElse(new UserProfile());

        profile.setEmail(email);
        profile.setName(request.getName());
        profile.setMobile(request.getMobile());
        profile.setAddress(request.getAddress());
        profile.setCity(request.getCity());
        profile.setState(request.getState());
        profile.setPincode(request.getPincode());
        profile.setDateOfBirth(request.getDateOfBirth());
        profile.setGender(request.getGender());

        userProfileRepository.save(profile);

        return mapToResponse(profile);
    }

    public UserProfileResponse getProfile(String email) {

        UserProfile profile = userProfileRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Profile not found"));

        return mapToResponse(profile);
    }

    private UserProfileResponse mapToResponse(UserProfile profile) {

        UserProfileResponse response = new UserProfileResponse();
        response.setId(profile.getId());
        response.setEmail(profile.getEmail());
        response.setName(profile.getName());
        response.setMobile(profile.getMobile());
        response.setAddress(profile.getAddress());
        response.setCity(profile.getCity());
        response.setState(profile.getState());
        response.setPincode(profile.getPincode());
        response.setDateOfBirth(profile.getDateOfBirth());
        response.setGender(profile.getGender());
        response.setKycStatus(profile.getKycStatus());
        response.setCreatedAt(profile.getCreatedAt() != null ? profile.getCreatedAt().toString() : null);
        response.setUpdatedAt(profile.getUpdatedAt() != null ? profile.getUpdatedAt().toString() : null);

        return response;
    }
}