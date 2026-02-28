package com.myheart.facturation.service;

import com.myheart.facturation.entity.Facture;
import com.myheart.facturation.entity.ModePaiement;
import com.myheart.facturation.entity.StatutFacture;
import com.myheart.facturation.repository.FactureRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class FacturationService {

    private final FactureRepository factureRepository;

    public Facture createFacture(Facture facture) {
        if (facture.getMontantTotal() == null) {
            facture.setMontantTotal(BigDecimal.ZERO);
        }
        facture.setStatut(StatutFacture.EN_ATTENTE);
        return factureRepository.save(facture);
    }

    public Facture getFactureById(Long id) {
        return factureRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Facture non trouvée: " + id));
    }

    public List<Facture> getFacturesByPatient(Long patientId) {
        return factureRepository.findByPatientId(patientId);
    }

    public List<Facture> getAllFactures() {
        return factureRepository.findAll();
    }

    public Facture payerFacture(Long id, BigDecimal montant, ModePaiement modePaiement) {
        Facture facture = getFactureById(id);
        facture.setMontantPaye(montant);
        facture.setModePaiement(modePaiement);
        facture.setStatut(StatutFacture.PAYEE);
        facture.setDatePaiement(LocalDateTime.now());
        return factureRepository.save(facture);
    }

    public Facture annulerFacture(Long id) {
        Facture facture = getFactureById(id);
        facture.setStatut(StatutFacture.ANNULEE);
        return factureRepository.save(facture);
    }
}
