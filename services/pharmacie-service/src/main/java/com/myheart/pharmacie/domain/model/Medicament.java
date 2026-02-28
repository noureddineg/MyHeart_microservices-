package com.myheart.pharmacie.domain.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Medicament {
    private Long id;
    private Long ordonnanceId;
    private String nom;
    private String dosage;
    private String forme; // comprimé, sirop, etc.
    private String posologie;
    private Integer dureeJours;
    private Integer quantite;
    private String instructions;
}
