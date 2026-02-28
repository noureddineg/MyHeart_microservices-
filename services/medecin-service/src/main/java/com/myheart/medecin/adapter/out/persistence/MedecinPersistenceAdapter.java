package com.myheart.medecin.adapter.out.persistence;

import com.myheart.medecin.adapter.out.persistence.entity.MedecinJpaEntity;
import com.myheart.medecin.adapter.out.persistence.mapper.MedecinMapper;
import com.myheart.medecin.adapter.out.persistence.repository.MedecinJpaRepository;
import com.myheart.medecin.domain.model.Medecin;
import com.myheart.medecin.domain.port.out.MedecinRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Component
@RequiredArgsConstructor
public class MedecinPersistenceAdapter implements MedecinRepository {

    private final MedecinJpaRepository jpaRepository;
    private final MedecinMapper mapper;

    @Override
    public Medecin save(Medecin medecin) {
        MedecinJpaEntity entity = mapper.toEntity(medecin);
        return mapper.toDomain(jpaRepository.save(entity));
    }

    @Override
    public Optional<Medecin> findById(Long id) {
        return jpaRepository.findById(id).map(mapper::toDomain);
    }

    @Override
    public Optional<Medecin> findByUserId(Long userId) {
        return jpaRepository.findByUserId(userId).map(mapper::toDomain);
    }

    @Override
    public List<Medecin> findAll() {
        return jpaRepository.findAll().stream().map(mapper::toDomain).collect(Collectors.toList());
    }

    @Override
    public List<Medecin> findBySpecialite(String specialite) {
        return jpaRepository.findBySpecialiteIgnoreCase(specialite).stream()
                .map(mapper::toDomain).collect(Collectors.toList());
    }

    @Override
    public List<Medecin> findByVille(String ville) {
        return jpaRepository.findByVilleIgnoreCase(ville).stream()
                .map(mapper::toDomain).collect(Collectors.toList());
    }

    @Override
    public void deleteById(Long id) {
        jpaRepository.deleteById(id);
    }

    @Override
    public boolean existsByEmail(String email) {
        return jpaRepository.existsByEmail(email);
    }
}
