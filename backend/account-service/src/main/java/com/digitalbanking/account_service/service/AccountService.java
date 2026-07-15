package com.digitalbanking.account_service.service;

import com.digitalbanking.account_service.dto.AccountRequest;
import com.digitalbanking.account_service.dto.AccountResponse;
import com.digitalbanking.account_service.entity.Account;
import com.digitalbanking.account_service.repository.AccountRepository;

import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class AccountService {

    private final AccountRepository accountRepository;

    public AccountService(AccountRepository accountRepository) {
        this.accountRepository = accountRepository;
    }

    public AccountResponse createAccount(String email, AccountRequest request) {

        Account account = new Account();
        account.setEmail(email);
        account.setAccountType(request.getAccountType());

        accountRepository.save(account);

        return mapToResponse(account);
    }

    public List<AccountResponse> getAccounts(String email) {

        return accountRepository.findByEmail(email)
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public AccountResponse getAccountByNumber(String accountNumber) {

        Account account = accountRepository.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        return mapToResponse(account);
    }

    private AccountResponse mapToResponse(Account account) {

        AccountResponse response = new AccountResponse();
        response.setId(account.getId());
        response.setAccountNumber(account.getAccountNumber());
        response.setEmail(account.getEmail());
        response.setAccountType(account.getAccountType());
        response.setBalance(account.getBalance());
        response.setStatus(account.getStatus());
        response.setCreatedAt(account.getCreatedAt() != null ? account.getCreatedAt().toString() : null);

        return response;
    }
}