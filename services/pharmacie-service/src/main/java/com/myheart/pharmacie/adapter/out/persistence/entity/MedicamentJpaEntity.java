package com.myheart.pharmacie.adapter.out.persistence.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "medicaments")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedicamentJpaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "ordonnance_id")
    private OrdonnanceJpaEntity ordonnance;

    @Column(nullable = false)
    private String nom;

    private String dosage;
    private String forme;
    private String posologie;
    private Integer dureeJours;
    private Integer quantite;

    @Column(columnDefinition = "TEXT")
    private String instructions;
}
