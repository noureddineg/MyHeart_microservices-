package com.myheart.medecin.domain.port.in;

import com.myheart.medecin.domain.model.Medecin;

import java.util.List;
import java.util.Optional;

public interface MedecinUseCase {
    Medecin createMedecin(Medecin medecin);
    Optional<Medecin> findById(Long id);
    Optional<Medecin> findByUserId(Long userId);
    List<Medecin> findAll();
    List<Medecin> findBySpecialite(String specialite);
    List<Medecin> findByVille(String ville);
    Medecin updateMedecin(Long id, Medecin medecin);
    void deleteMedecin(Long id);
}
