package com.myheart.pharmacie.domain.service;

import com.myheart.pharmacie.domain.model.Ordonnance;
import com.myheart.pharmacie.domain.model.StatutOrdonnance;
import com.myheart.pharmacie.domain.port.in.OrdonnanceUseCase;
import com.myheart.pharmacie.domain.port.out.OrdonnanceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class OrdonnanceDomainService implements OrdonnanceUseCase {

    private final OrdonnanceRepository ordonnanceRepository;

    @Override
    public Ordonnance createOrdonnance(Ordonnance ordonnance) {
        if (ordonnance.getNumerOrdonnance() == null) {
            ordonnance.setNumerOrdonnance("ORD-" + System.currentTimeMillis());
        }
        ordonnance.setStatut(StatutOrdonnance.ACTIVE);
        if (ordonnance.getDatePresciption() == null) {
            ordonnance.setDatePresciption(LocalDate.now());
        }
        if (ordonnance.getDateExpiration() == null) {
            ordonnance.setDateExpiration(LocalDate.now().plusMonths(3));
        }
        return ordonnanceRepository.save(ordonnance);
    }

    @Override
    public Optional<Ordonnance> findById(Long id) {
        return ordonnanceRepository.findById(id);
    }

    @Override
    public List<Ordonnance> findByPatientId(Long patientId) {
        return ordonnanceRepository.findByPatientId(patientId);
    }

    @Override
    public List<Ordonnance> findByMedecinId(Long medecinId) {
        return ordonnanceRepository.findByMedecinId(medecinId);
    }

    @Override
    public Ordonnance updateOrdonnance(Long id, Ordonnance updated) {
        Ordonnance existing = ordonnanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ordonnance non trouvée: " + id));
        existing.setInstructions(updated.getInstructions());
        existing.setMedicaments(updated.getMedicaments());
        return ordonnanceRepository.save(existing);
    }

    @Override
    public Ordonnance dispenserOrdonnance(Long id) {
        Ordonnance ordonnance = ordonnanceRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Ordonnance non trouvée: " + id));
        ordonnance.setStatut(StatutOrdonnance.DISPENSEE);
        return ordonnanceRepository.save(ordonnance);
    }

    @Override
    public void deleteOrdonnance(Long id) {
        ordonnanceRepository.deleteById(id);
    }
}
