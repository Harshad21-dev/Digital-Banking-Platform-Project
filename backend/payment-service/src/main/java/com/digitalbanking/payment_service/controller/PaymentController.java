package com.digitalbanking.payment_service.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.digitalbanking.payment_service.dto.PaymentRequest;
import com.digitalbanking.payment_service.dto.PaymentResponse;
import com.digitalbanking.payment_service.service.PaymentService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    private final PaymentService paymentService;

    public PaymentController(PaymentService paymentService) {
        this.paymentService = paymentService;
    }

    @PostMapping("/make")
    public ResponseEntity<PaymentResponse> makePayment(
            Authentication authentication,
            @Valid @RequestBody PaymentRequest request
    ) {
        String email = authentication.getName();
        return ResponseEntity.ok(paymentService.makePayment(email, request));
    }

    @GetMapping("/my-payments")
    public ResponseEntity<List<PaymentResponse>> getMyPayments(
            Authentication authentication
    ) {
        String email = authentication.getName();
        return ResponseEntity.ok(paymentService.getMyPayments(email));
    }

}