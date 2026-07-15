package com.digitalbanking.payment_service.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class PaymentResponse {

    private Long id;
    private String paymentId;
    private String email;
    private String paymentType;
    private String beneficiary;
    private BigDecimal amount;
    private String status;
    private String description;
    private String createdAt;

}