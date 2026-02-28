package com.myheart.facturation.repository;

import com.myheart.facturation.entity.Facture;
import com.myheart.facturation.entity.StatutFacture;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FactureRepository extends JpaRepository<Facture, Long> {
    List<Facture> findByPatientId(Long patientId);
    List<Facture> findByMedecinId(Long medecinId);
    List<Facture> findByStatut(StatutFacture statut);
    Optional<Facture> findByNumeroFacture(String numeroFacture);
}
