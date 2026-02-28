package com.myheart.facturation.dto;

import com.myheart.facturation.entity.ModePaiement;
import lombok.Data;

import java.math.BigDecimal;

@Data
public class PaiementDto {
    private BigDecimal montant;
    private ModePaiement modePaiement;
}
