package com.myheart.medecin.adapter.out.persistence.mapper;

import com.myheart.medecin.adapter.out.persistence.entity.MedecinJpaEntity;
import com.myheart.medecin.domain.model.Medecin;
import org.springframework.stereotype.Component;

@Component
public class MedecinMapper {

    public MedecinJpaEntity toEntity(Medecin domain) {
        return MedecinJpaEntity.builder()
                .id(domain.getId())
                .userId(domain.getUserId())
                .firstName(domain.getFirstName())
                .lastName(domain.getLastName())
                .email(domain.getEmail())
                .phone(domain.getPhone())
                .specialite(domain.getSpecialite())
                .numeroOrdre(domain.getNumeroOrdre())
                .cabinet(domain.getCabinet())
                .adresseCabinet(domain.getAdresseCabinet())
                .ville(domain.getVille())
                .codePostal(domain.getCodePostal())
                .consultationPrice(domain.getConsultationPrice())
                .build();
    }

    public Medecin toDomain(MedecinJpaEntity entity) {
        return Medecin.builder()
                .id(entity.getId())
                .userId(entity.getUserId())
                .firstName(entity.getFirstName())
                .lastName(entity.getLastName())
                .email(entity.getEmail())
                .phone(entity.getPhone())
                .specialite(entity.getSpecialite())
                .numeroOrdre(entity.getNumeroOrdre())
                .cabinet(entity.getCabinet())
                .adresseCabinet(entity.getAdresseCabinet())
                .ville(entity.getVille())
                .codePostal(entity.getCodePostal())
                .consultationPrice(entity.getConsultationPrice())
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }
}
