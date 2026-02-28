package com.myheart.pharmacie.domain.port.out;

import com.myheart.pharmacie.domain.model.Ordonnance;

import java.util.List;
import java.util.Optional;

public interface OrdonnanceRepository {
    Ordonnance save(Ordonnance ordonnance);
    Optional<Ordonnance> findById(Long id);
    List<Ordonnance> findByPatientId(Long patientId);
    List<Ordonnance> findByMedecinId(Long medecinId);
    void deleteById(Long id);
}
