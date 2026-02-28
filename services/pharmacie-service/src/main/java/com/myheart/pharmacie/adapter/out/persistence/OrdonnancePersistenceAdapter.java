package com.myheart.pharmacie.adapter.out.persistence;

import com.myheart.pharmacie.adapter.out.persistence.entity.MedicamentJpaEntity;
import com.myheart.pharmacie.adapter.out.persistence.entity.OrdonnanceJpaEntity;
import com.myheart.pharmacie.adapter.out.persistence.repository.OrdonnanceJpaRepository;
import com.myheart.pharmacie.domain.model.Medicament;
import com.myheart.pharmacie.domain.model.Ordonnance;
import com.myheart.pharmacie.domain.port.out.OrdonnanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class OrdonnancePersistenceAdapter implements OrdonnanceRepository {

    private final OrdonnanceJpaRepository jpaRepository;

    @Override
    public Ordonnance save(Ordonnance ordonnance) {
        OrdonnanceJpaEntity entity = toEntity(ordonnance);
        OrdonnanceJpaEntity saved = jpaRepository.save(entity);
        return toDomain(saved);
    }

    @Override
    public Optional<Ordonnance> findById(Long id) {
        return jpaRepository.findById(id).map(this::toDomain);
    }

    @Override
    public List<Ordonnance> findByPatientId(Long patientId) {
        return jpaRepository.findByPatientId(patientId).stream()
                .map(this::toDomain).collect(Collectors.toList());
    }

    @Override
    public List<Ordonnance> findByMedecinId(Long medecinId) {
        return jpaRepository.findByMedecinId(medecinId).stream()
                .map(this::toDomain).collect(Collectors.toList());
    }

    @Override
    public void deleteById(Long id) {
        jpaRepository.deleteById(id);
    }

    private OrdonnanceJpaEntity toEntity(Ordonnance domain) {
        OrdonnanceJpaEntity entity = OrdonnanceJpaEntity.builder()
                .id(domain.getId())
                .patientId(domain.getPatientId())
                .medecinId(domain.getMedecinId())
                .consultationId(domain.getConsultationId())
                .numerOrdonnance(domain.getNumerOrdonnance())
                .datePresciption(domain.getDatePresciption())
                .dateExpiration(domain.getDateExpiration())
                .statut(domain.getStatut())
                .instructions(domain.getInstructions())
                .build();

        if (domain.getMedicaments() != null) {
            final OrdonnanceJpaEntity finalEntity = entity;
            List<MedicamentJpaEntity> medicaments = domain.getMedicaments().stream()
                    .map(m -> MedicamentJpaEntity.builder()
                            .id(m.getId())
                            .ordonnance(finalEntity)
                            .nom(m.getNom())
                            .dosage(m.getDosage())
                            .forme(m.getForme())
                            .posologie(m.getPosologie())
                            .dureeJours(m.getDureeJours())
                            .quantite(m.getQuantite())
                            .instructions(m.getInstructions())
                            .build())
                    .collect(Collectors.toList());
            entity.setMedicaments(medicaments);
        }
        return entity;
    }

    private Ordonnance toDomain(OrdonnanceJpaEntity entity) {
        List<Medicament> medicaments = entity.getMedicaments() == null ? List.of() :
                entity.getMedicaments().stream()
                        .map(m -> Medicament.builder()
                                .id(m.getId())
                                .ordonnanceId(entity.getId())
                                .nom(m.getNom())
                                .dosage(m.getDosage())
                                .forme(m.getForme())
                                .posologie(m.getPosologie())
                                .dureeJours(m.getDureeJours())
                                .quantite(m.getQuantite())
                                .instructions(m.getInstructions())
                                .build())
                        .collect(Collectors.toList());

        return Ordonnance.builder()
                .id(entity.getId())
                .patientId(entity.getPatientId())
                .medecinId(entity.getMedecinId())
                .consultationId(entity.getConsultationId())
                .numerOrdonnance(entity.getNumerOrdonnance())
                .datePresciption(entity.getDatePresciption())
                .dateExpiration(entity.getDateExpiration())
                .statut(entity.getStatut())
                .instructions(entity.getInstructions())
                .medicaments(medicaments)
                .createdAt(entity.getCreatedAt())
                .updatedAt(entity.getUpdatedAt())
                .build();
    }
}
