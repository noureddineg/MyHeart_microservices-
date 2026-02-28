package com.myheart.medecin.application.usecase;

import com.myheart.medecin.application.dto.MedecinRequest;
import com.myheart.medecin.application.dto.MedecinResponse;
import com.myheart.medecin.domain.model.Medecin;
import com.myheart.medecin.domain.port.in.MedecinUseCase;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MedecinApplicationService {

    private final MedecinUseCase medecinUseCase;

    public MedecinResponse createMedecin(MedecinRequest request) {
        Medecin medecin = toDomain(request);
        return toResponse(medecinUseCase.createMedecin(medecin));
    }

    public Optional<MedecinResponse> findById(Long id) {
        return medecinUseCase.findById(id).map(this::toResponse);
    }

    public Optional<MedecinResponse> findByUserId(Long userId) {
        return medecinUseCase.findByUserId(userId).map(this::toResponse);
    }

    public List<MedecinResponse> findAll() {
        return medecinUseCase.findAll().stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<MedecinResponse> findBySpecialite(String specialite) {
        return medecinUseCase.findBySpecialite(specialite).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    public List<MedecinResponse> findByVille(String ville) {
        return medecinUseCase.findByVille(ville).stream()
                .map(this::toResponse).collect(Collectors.toList());
    }

    public MedecinResponse updateMedecin(Long id, MedecinRequest request) {
        return toResponse(medecinUseCase.updateMedecin(id, toDomain(request)));
    }

    public void deleteMedecin(Long id) {
        medecinUseCase.deleteMedecin(id);
    }

    private Medecin toDomain(MedecinRequest req) {
        return Medecin.builder()
                .userId(req.getUserId())
                .firstName(req.getFirstName())
                .lastName(req.getLastName())
                .email(req.getEmail())
                .phone(req.getPhone())
                .specialite(req.getSpecialite())
                .numeroOrdre(req.getNumeroOrdre())
                .cabinet(req.getCabinet())
                .adresseCabinet(req.getAdresseCabinet())
                .ville(req.getVille())
                .codePostal(req.getCodePostal())
                .consultationPrice(req.getConsultationPrice())
                .build();
    }

    private MedecinResponse toResponse(Medecin m) {
        return MedecinResponse.builder()
                .id(m.getId())
                .userId(m.getUserId())
                .firstName(m.getFirstName())
                .lastName(m.getLastName())
                .email(m.getEmail())
                .phone(m.getPhone())
                .specialite(m.getSpecialite())
                .numeroOrdre(m.getNumeroOrdre())
                .cabinet(m.getCabinet())
                .adresseCabinet(m.getAdresseCabinet())
                .ville(m.getVille())
                .codePostal(m.getCodePostal())
                .consultationPrice(m.getConsultationPrice())
                .createdAt(m.getCreatedAt())
                .updatedAt(m.getUpdatedAt())
                .build();
    }
}
