package com.myheart.pharmacie.adapter.out.persistence.repository;

import com.myheart.pharmacie.adapter.out.persistence.entity.OrdonnanceJpaEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrdonnanceJpaRepository extends JpaRepository<OrdonnanceJpaEntity, Long> {
    List<OrdonnanceJpaEntity> findByPatientId(Long patientId);
    List<OrdonnanceJpaEntity> findByMedecinId(Long medecinId);
}
