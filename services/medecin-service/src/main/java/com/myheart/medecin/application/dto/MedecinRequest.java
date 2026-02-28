package com.myheart.medecin.application.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class MedecinRequest {
    private Long userId;
    @NotBlank private String firstName;
    @NotBlank private String lastName;
    @Email @NotBlank private String email;
    private String phone;
    @NotBlank private String specialite;
    private String numeroOrdre;
    private String cabinet;
    private String adresseCabinet;
    private String ville;
    private String codePostal;
    private Double consultationPrice;
}
