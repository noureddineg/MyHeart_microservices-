package com.myheart.medecin.adapter.out.persistence.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.DayOfWeek;
import java.time.LocalTime;

@Entity
@Table(name = "disponibilites")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DisponibiliteJpaEntity {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "medecin_id")
    private MedecinJpaEntity medecin;

    @Enumerated(EnumType.STRING)
    private DayOfWeek jourSemaine;

    private LocalTime heureDebut;
    private LocalTime heureFin;
    private boolean disponible;
}
