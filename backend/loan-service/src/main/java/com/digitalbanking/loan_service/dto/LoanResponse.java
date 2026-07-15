package com.digitalbanking.loan_service.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class LoanResponse {

    private Long id;
    private String loanId;
    private String email;
    private String loanType;
    private BigDecimal amount;
    private Integer tenureMonths;
    private BigDecimal interestRate;
    private String status;
    private String purpose;
    private String appliedAt;
    private String updatedAt;

}