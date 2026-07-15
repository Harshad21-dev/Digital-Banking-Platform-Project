package com.digitalbanking.account_service.repository;

import com.digitalbanking.account_service.entity.Account;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface AccountRepository extends JpaRepository<Account, Long> {

    List<Account> findByEmail(String email);

    Optional<Account> findByAccountNumber(String accountNumber);

}