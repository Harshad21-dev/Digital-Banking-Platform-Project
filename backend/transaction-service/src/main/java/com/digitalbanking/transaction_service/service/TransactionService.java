package com.digitalbanking.transaction_service.service;

import com.digitalbanking.transaction_service.dto.TransactionRequest;
import com.digitalbanking.transaction_service.dto.TransactionResponse;
import com.digitalbanking.transaction_service.entity.Transaction;
import com.digitalbanking.transaction_service.repository.TransactionRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final KafkaProducerService kafkaProducerService;

    public TransactionService(
            TransactionRepository transactionRepository,
            KafkaProducerService kafkaProducerService
    ) {
        this.transactionRepository = transactionRepository;
        this.kafkaProducerService = kafkaProducerService;
    }

    public TransactionResponse transfer(String email, TransactionRequest request) {

        Transaction transaction = new Transaction();
        transaction.setEmail(email);
        transaction.setFromAccount(request.getFromAccount());
        transaction.setToAccount(request.getToAccount());
        transaction.setAmount(request.getAmount());
        transaction.setType("TRANSFER");
        transaction.setDescription(request.getDescription());

        transactionRepository.save(transaction);

        // Send Kafka Event
        String event = "TRANSFER|" + email + "|" + request.getFromAccount()
                + "|" + request.getToAccount() + "|" + request.getAmount();
        kafkaProducerService.sendTransactionEvent(event);

        return mapToResponse(transaction);
    }

    public List<TransactionResponse> getMyTransactions(String email) {

        return transactionRepository.findByEmailOrderByCreatedAtDesc(email)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<TransactionResponse> getTransactionsByAccount(String accountNumber) {

        return transactionRepository
                .findByFromAccountOrToAccountOrderByCreatedAtDesc(accountNumber, accountNumber)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    private TransactionResponse mapToResponse(Transaction transaction) {

        TransactionResponse response = new TransactionResponse();
        response.setId(transaction.getId());
        response.setTransactionId(transaction.getTransactionId());
        response.setFromAccount(transaction.getFromAccount());
        response.setToAccount(transaction.getToAccount());
        response.setAmount(transaction.getAmount());
        response.setType(transaction.getType());
        response.setStatus(transaction.getStatus());
        response.setDescription(transaction.getDescription());
        response.setCreatedAt(transaction.getCreatedAt() != null ? transaction.getCreatedAt().toString() : null);

        return response;
    }
    public List<TransactionResponse> getAllTransactions() {
        return transactionRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }
}