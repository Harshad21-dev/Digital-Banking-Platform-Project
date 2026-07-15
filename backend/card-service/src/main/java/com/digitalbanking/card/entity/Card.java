package com.digitalbanking.card.entity;


import jakarta.persistence.*;
import lombok.*;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Table(name="cards")
public class Card {


@Id
@GeneratedValue(strategy = GenerationType.IDENTITY)
private Long id;


private Long userId;


private String cardNumber;


private String cardType;


private String expiryDate;


private String cvv;


private String status;


private Double cardLimit;


}