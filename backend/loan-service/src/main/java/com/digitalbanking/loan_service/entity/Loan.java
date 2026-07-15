package com.digitalbanking.loan_service.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "loans")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Loan {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String loanId;
    private String email;
    private String loanType;
    private BigDecimal amount;
    private Integer tenureMonths;
    private BigDecimal interestRate;
    private String status;
    private String purpose;
    private LocalDateTime appliedAt;
    private LocalDateTime updatedAt;

    @PrePersist
    public void beforeSave() {
        this.appliedAt = LocalDateTime.now();
        this.updatedAt = LocalDateTime.now();
        if (this.status == null) {
            this.status = "PENDING";
        }
        if (this.loanId == null) {
            this.loanId = "LOAN" + System.currentTimeMillis();
        }
        if (this.interestRate == null) {
            this.interestRate = new BigDecimal("10.5");
        }
    }

    @PreUpdate
    public void beforeUpdate() {
        this.updatedAt = LocalDateTime.now();
    }
}