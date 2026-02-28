package com.myheart.pharmacie.adapter.out.persistence.entity;

import com.myheart.pharmacie.domain.model.StatutOrdonnance;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "ordonnances")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class OrdonnanceJpaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private Long patientId;

    @Column(nullable = false)
    private Long medecinId;

    private Long consultationId;

    @Column(unique = true)
    private String numerOrdonnance;

    private LocalDate datePresciption;
    private LocalDate dateExpiration;

    @Enumerated(EnumType.STRING)
    private StatutOrdonnance statut;

    @Column(columnDefinition = "TEXT")
    private String instructions;

    @OneToMany(mappedBy = "ordonnance", cascade = CascadeType.ALL, fetch = FetchType.EAGER)
    private List<MedicamentJpaEntity> medicaments;

    @Column(nullable = false, updatable = false)
    private LocalDateTime createdAt;

    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
