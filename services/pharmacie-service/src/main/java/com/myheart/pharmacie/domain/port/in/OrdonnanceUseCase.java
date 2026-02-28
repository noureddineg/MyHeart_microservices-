package com.myheart.pharmacie.domain.port.in;

import com.myheart.pharmacie.domain.model.Ordonnance;

import java.util.List;
import java.util.Optional;

public interface OrdonnanceUseCase {
    Ordonnance createOrdonnance(Ordonnance ordonnance);
    Optional<Ordonnance> findById(Long id);
    List<Ordonnance> findByPatientId(Long patientId);
    List<Ordonnance> findByMedecinId(Long medecinId);
    Ordonnance updateOrdonnance(Long id, Ordonnance ordonnance);
    Ordonnance dispenserOrdonnance(Long id);
    void deleteOrdonnance(Long id);
}
