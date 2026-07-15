package com.digitalbanking.card.service;


import com.digitalbanking.card.dto.CardRequest;
import com.digitalbanking.card.dto.CardResponse;


public interface CardService {


CardResponse applyCard(CardRequest request);


Card blockCard(Long id);


Card unblockCard(Long id);


}