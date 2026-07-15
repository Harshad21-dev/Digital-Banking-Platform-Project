package com.digitalbanking.loan_service.service;

import com.digitalbanking.loan_service.dto.LoanRequest;
import com.digitalbanking.loan_service.dto.LoanResponse;
import com.digitalbanking.loan_service.entity.Loan;
import com.digitalbanking.loan_service.repository.LoanRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class LoanService {

    private final LoanRepository loanRepository;

    public LoanService(LoanRepository loanRepository) {
        this.loanRepository = loanRepository;
    }

    public LoanResponse applyLoan(String email, LoanRequest request) {

        Loan loan = new Loan();
        loan.setEmail(email);
        loan.setLoanType(request.getLoanType());
        loan.setAmount(request.getAmount());
        loan.setTenureMonths(request.getTenureMonths());
        loan.setPurpose(request.getPurpose());

        loanRepository.save(loan);

        return mapToResponse(loan);
    }

    public List<LoanResponse> getMyLoans(String email) {

        return loanRepository.findByEmailOrderByAppliedAtDesc(email)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public LoanResponse getLoanById(String loanId) {

        Loan loan = loanRepository.findByLoanId(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        return mapToResponse(loan);
    }

    public LoanResponse updateLoanStatus(String loanId, String status) {

        Loan loan = loanRepository.findByLoanId(loanId)
                .orElseThrow(() -> new RuntimeException("Loan not found"));

        loan.setStatus(status);
        loanRepository.save(loan);

        return mapToResponse(loan);
    }

    private LoanResponse mapToResponse(Loan loan) {

        LoanResponse response = new LoanResponse();
        response.setId(loan.getId());
        response.setLoanId(loan.getLoanId());
        response.setEmail(loan.getEmail());
        response.setLoanType(loan.getLoanType());
        response.setAmount(loan.getAmount());
        response.setTenureMonths(loan.getTenureMonths());
        response.setInterestRate(loan.getInterestRate());
        response.setStatus(loan.getStatus());
        response.setPurpose(loan.getPurpose());
        response.setAppliedAt(loan.getAppliedAt() != null ? loan.getAppliedAt().toString() : null);
        response.setUpdatedAt(loan.getUpdatedAt() != null ? loan.getUpdatedAt().toString() : null);

        return response;
    }
    
    public List<LoanResponse> getAllLoans() {
        return loanRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
}