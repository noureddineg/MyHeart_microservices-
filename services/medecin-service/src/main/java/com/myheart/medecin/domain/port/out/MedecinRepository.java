package com.myheart.medecin.domain.port.out;

import com.myheart.medecin.domain.model.Medecin;

import java.util.List;
import java.util.Optional;

public interface MedecinRepository {
    Medecin save(Medecin medecin);
    Optional<Medecin> findById(Long id);
    Optional<Medecin> findByUserId(Long userId);
    List<Medecin> findAll();
    List<Medecin> findBySpecialite(String specialite);
    List<Medecin> findByVille(String ville);
    void deleteById(Long id);
    boolean existsByEmail(String email);
}
