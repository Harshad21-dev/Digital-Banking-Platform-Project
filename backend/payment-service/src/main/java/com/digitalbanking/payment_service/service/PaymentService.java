package com.digitalbanking.payment_service.service;

import com.digitalbanking.payment_service.dto.PaymentRequest;
import com.digitalbanking.payment_service.dto.PaymentResponse;
import com.digitalbanking.payment_service.entity.Payment;
import com.digitalbanking.payment_service.repository.PaymentRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PaymentService {

    private final PaymentRepository paymentRepository;

    public PaymentService(PaymentRepository paymentRepository) {
        this.paymentRepository = paymentRepository;
    }

    public PaymentResponse makePayment(String email, PaymentRequest request) {

        Payment payment = new Payment();
        payment.setEmail(email);
        payment.setPaymentType(request.getPaymentType());
        payment.setBeneficiary(request.getBeneficiary());
        payment.setAmount(request.getAmount());
        payment.setDescription(request.getDescription());

        paymentRepository.save(payment);

        return mapToResponse(payment);
    }

    public List<PaymentResponse> getMyPayments(String email) {

        return paymentRepository.findByEmailOrderByCreatedAtDesc(email)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private PaymentResponse mapToResponse(Payment payment) {

        PaymentResponse response = new PaymentResponse();
        response.setId(payment.getId());
        response.setPaymentId(payment.getPaymentId());
        response.setEmail(payment.getEmail());
        response.setPaymentType(payment.getPaymentType());
        response.setBeneficiary(payment.getBeneficiary());
        response.setAmount(payment.getAmount());
        response.setStatus(payment.getStatus());
        response.setDescription(payment.getDescription());
        response.setCreatedAt(payment.getCreatedAt() != null ? payment.getCreatedAt().toString() : null);

        return response;
    }
}