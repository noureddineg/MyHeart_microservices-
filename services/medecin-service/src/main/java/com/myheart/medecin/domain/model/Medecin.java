package com.myheart.medecin.domain.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Medecin {
    private Long id;
    private Long userId;
    private String firstName;
    private String lastName;
    private String email;
    private String phone;
    private String specialite;
    private String numeroOrdre;
    private String cabinet;
    private String adresseCabinet;
    private String ville;
    private String codePostal;
    private Double consultationPrice;
    private List<Disponibilite> disponibilites;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
