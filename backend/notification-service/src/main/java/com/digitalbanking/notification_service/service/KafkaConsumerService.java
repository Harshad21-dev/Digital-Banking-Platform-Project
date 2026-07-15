package com.digitalbanking.notification_service.service;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class KafkaConsumerService {

    @KafkaListener(topics = "transaction-events", groupId = "notification-group")
    public void consumeTransactionEvent(String message) {
        System.out.println("Notification Received: " + message);

        String[] parts = message.split("\\|");

        if (parts[0].equals("TRANSFER")) {
            String email = parts[1];
            String fromAccount = parts[2];
            String toAccount = parts[3];
            String amount = parts[4];

            System.out.println("=================================");
            System.out.println("NOTIFICATION SENT TO: " + email);
            System.out.println("Transfer of Rs." + amount + " from " 
                + fromAccount + " to " + toAccount + " was successful!");
            System.out.println("=================================");
        }
    }
}