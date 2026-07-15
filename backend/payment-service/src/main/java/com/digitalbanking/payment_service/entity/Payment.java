package com.digitalbanking.payment_service.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "payments")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Payment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String paymentId;
    private String email;
    private String paymentType;
    private String beneficiary;
    private BigDecimal amount;
    private String status;
    private String description;
    private LocalDateTime createdAt;

    @PrePersist
    public void beforeSave() {
        this.createdAt = LocalDateTime.now();
        if (this.status == null) {
            this.status = "SUCCESS";
        }
        if (this.paymentId == null) {
            this.paymentId = "PAY" + System.currentTimeMillis();
        }
    }
}