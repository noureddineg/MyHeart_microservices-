package com.myheart.medecin.adapter.out.persistence.repository;

import com.myheart.medecin.adapter.out.persistence.entity.MedecinJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MedecinJpaRepository extends JpaRepository<MedecinJpaEntity, Long> {
    Optional<MedecinJpaEntity> findByUserId(Long userId);
    List<MedecinJpaEntity> findBySpecialiteIgnoreCase(String specialite);
    List<MedecinJpaEntity> findByVilleIgnoreCase(String ville);
    boolean existsByEmail(String email);
}
