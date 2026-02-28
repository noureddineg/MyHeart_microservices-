package com.myheart.dossier.service;

import com.myheart.dossier.entity.Consultation;
import com.myheart.dossier.entity.DossierMedical;
import com.myheart.dossier.repository.ConsultationRepository;
import com.myheart.dossier.repository.DossierMedicalRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DossierMedicalService {

    private final DossierMedicalRepository dossierRepository;
    private final ConsultationRepository consultationRepository;

    public DossierMedical createDossier(DossierMedical dossier) {
        return dossierRepository.save(dossier);
    }

    public DossierMedical getDossierById(Long id) {
        return dossierRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Dossier non trouvé: " + id));
    }

    public DossierMedical getDossierByPatientId(Long patientId) {
        return dossierRepository.findByPatientId(patientId)
                .orElseThrow(() -> new RuntimeException("Dossier non trouvé pour patient: " + patientId));
    }

    public DossierMedical updateDossier(Long id, DossierMedical updated) {
        DossierMedical existing = getDossierById(id);
        existing.setAntecedentsMedicaux(updated.getAntecedentsMedicaux());
        existing.setAntecedentsChirurgicaux(updated.getAntecedentsChirurgicaux());
        existing.setAntecedentsFamiliaux(updated.getAntecedentsFamiliaux());
        existing.setAllergies(updated.getAllergies());
        existing.setTraitementsEnCours(updated.getTraitementsEnCours());
        existing.setGroupeSanguin(updated.getGroupeSanguin());
        return dossierRepository.save(existing);
    }

    public Consultation addConsultation(Long dossierId, Consultation consultation) {
        DossierMedical dossier = getDossierById(dossierId);
        consultation.setDossierMedical(dossier);
        return consultationRepository.save(consultation);
    }

    public List<Consultation> getConsultationsByDossier(Long dossierId) {
        return consultationRepository.findByDossierMedicalId(dossierId);
    }
}
