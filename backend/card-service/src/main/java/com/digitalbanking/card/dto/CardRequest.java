package com.digitalbanking.card.dto;


import lombok.Data;


@Data
public class CardRequest {


private Long userId;

private String cardType;

private Double cardLimit;


}