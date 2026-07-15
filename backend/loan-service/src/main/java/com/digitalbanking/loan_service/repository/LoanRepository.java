package com.digitalbanking.loan_service.repository;

import com.digitalbanking.loan_service.entity.Loan;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface LoanRepository extends JpaRepository<Loan, Long> {

    List<Loan> findByEmailOrderByAppliedAtDesc(String email);
    Optional<Loan> findByLoanId(String loanId);

}