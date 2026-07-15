package com.digitalbanking.transaction_service.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.digitalbanking.transaction_service.dto.TransactionRequest;
import com.digitalbanking.transaction_service.dto.TransactionResponse;
import com.digitalbanking.transaction_service.service.TransactionService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    @PostMapping("/transfer")
    public ResponseEntity<TransactionResponse> transfer(
            Authentication authentication,
            @Valid @RequestBody TransactionRequest request
    ) {
        String email = authentication.getName();
        return ResponseEntity.ok(transactionService.transfer(email, request));
    }
    @GetMapping("/my-transactions")
    public ResponseEntity<List<TransactionResponse>> getMyTransactions(
            Authentication authentication
    ) {
        String email = authentication.getName();
        return ResponseEntity.ok(transactionService.getMyTransactions(email));
    }

    @GetMapping("/account/{accountNumber}")
    public ResponseEntity<List<TransactionResponse>> getTransactionsByAccount(
            @PathVariable String accountNumber
    ) {
        return ResponseEntity.ok(transactionService.getTransactionsByAccount(accountNumber));
    }
    
    @GetMapping("/all")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<TransactionResponse>> getAllTransactions() {
        return ResponseEntity.ok(transactionService.getAllTransactions());
    }
}