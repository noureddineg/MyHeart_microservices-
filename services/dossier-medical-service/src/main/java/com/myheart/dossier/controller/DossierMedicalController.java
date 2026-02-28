package com.myheart.dossier.controller;

import com.myheart.dossier.entity.Consultation;
import com.myheart.dossier.entity.DossierMedical;
import com.myheart.dossier.service.DossierMedicalService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dossiers")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DossierMedicalController {

    private final DossierMedicalService dossierService;

    @PostMapping
    public ResponseEntity<DossierMedical> createDossier(@RequestBody DossierMedical dossier) {
        return ResponseEntity.status(HttpStatus.CREATED).body(dossierService.createDossier(dossier));
    }

    @GetMapping("/{id}")
    public ResponseEntity<DossierMedical> getDossier(@PathVariable Long id) {
        return ResponseEntity.ok(dossierService.getDossierById(id));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<DossierMedical> getDossierByPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(dossierService.getDossierByPatientId(patientId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<DossierMedical> updateDossier(@PathVariable Long id,
                                                         @RequestBody DossierMedical dossier) {
        return ResponseEntity.ok(dossierService.updateDossier(id, dossier));
    }

    @PostMapping("/{dossierId}/consultations")
    public ResponseEntity<Consultation> addConsultation(@PathVariable Long dossierId,
                                                         @RequestBody Consultation consultation) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(dossierService.addConsultation(dossierId, consultation));
    }

    @GetMapping("/{dossierId}/consultations")
    public ResponseEntity<List<Consultation>> getConsultations(@PathVariable Long dossierId) {
        return ResponseEntity.ok(dossierService.getConsultationsByDossier(dossierId));
    }
}
