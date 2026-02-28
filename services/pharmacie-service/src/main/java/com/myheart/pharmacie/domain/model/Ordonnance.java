package com.myheart.pharmacie.domain.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Ordonnance {
    private Long id;
    private Long patientId;
    private Long medecinId;
    private Long consultationId;
    private String numerOrdonnance;
    private LocalDate datePresciption;
    private LocalDate dateExpiration;
    private StatutOrdonnance statut;
    private List<Medicament> medicaments;
    private String instructions;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
