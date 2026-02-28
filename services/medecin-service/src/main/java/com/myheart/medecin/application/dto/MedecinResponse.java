package com.myheart.medecin.application.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedecinResponse {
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
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
