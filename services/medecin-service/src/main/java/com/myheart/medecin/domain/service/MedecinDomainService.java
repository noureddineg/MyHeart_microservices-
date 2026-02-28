package com.myheart.medecin.domain.service;

import com.myheart.medecin.domain.model.Medecin;
import com.myheart.medecin.domain.port.in.MedecinUseCase;
import com.myheart.medecin.domain.port.out.MedecinRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class MedecinDomainService implements MedecinUseCase {

    private final MedecinRepository medecinRepository;

    @Override
    public Medecin createMedecin(Medecin medecin) {
        if (medecinRepository.existsByEmail(medecin.getEmail())) {
            throw new RuntimeException("Un médecin avec cet email existe déjà");
        }
        return medecinRepository.save(medecin);
    }

    @Override
    public Optional<Medecin> findById(Long id) {
        return medecinRepository.findById(id);
    }

    @Override
    public Optional<Medecin> findByUserId(Long userId) {
        return medecinRepository.findByUserId(userId);
    }

    @Override
    public List<Medecin> findAll() {
        return medecinRepository.findAll();
    }

    @Override
    public List<Medecin> findBySpecialite(String specialite) {
        return medecinRepository.findBySpecialite(specialite);
    }

    @Override
    public List<Medecin> findByVille(String ville) {
        return medecinRepository.findByVille(ville);
    }

    @Override
    public Medecin updateMedecin(Long id, Medecin updated) {
        Medecin existing = medecinRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Médecin non trouvé: " + id));

        existing.setFirstName(updated.getFirstName());
        existing.setLastName(updated.getLastName());
        existing.setPhone(updated.getPhone());
        existing.setSpecialite(updated.getSpecialite());
        existing.setCabinet(updated.getCabinet());
        existing.setAdresseCabinet(updated.getAdresseCabinet());
        existing.setVille(updated.getVille());
        existing.setCodePostal(updated.getCodePostal());
        existing.setConsultationPrice(updated.getConsultationPrice());

        return medecinRepository.save(existing);
    }

    @Override
    public void deleteMedecin(Long id) {
        medecinRepository.deleteById(id);
    }
}
