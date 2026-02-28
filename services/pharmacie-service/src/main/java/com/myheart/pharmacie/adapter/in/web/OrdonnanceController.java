package com.myheart.pharmacie.adapter.in.web;

import com.myheart.pharmacie.domain.model.Ordonnance;
import com.myheart.pharmacie.domain.port.in.OrdonnanceUseCase;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/ordonnances")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class OrdonnanceController {

    private final OrdonnanceUseCase ordonnanceUseCase;

    @PostMapping
    public ResponseEntity<Ordonnance> createOrdonnance(@RequestBody Ordonnance ordonnance) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ordonnanceUseCase.createOrdonnance(ordonnance));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Ordonnance> getOrdonnance(@PathVariable Long id) {
        return ordonnanceUseCase.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Ordonnance>> getByPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(ordonnanceUseCase.findByPatientId(patientId));
    }

    @GetMapping("/medecin/{medecinId}")
    public ResponseEntity<List<Ordonnance>> getByMedecin(@PathVariable Long medecinId) {
        return ResponseEntity.ok(ordonnanceUseCase.findByMedecinId(medecinId));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Ordonnance> updateOrdonnance(@PathVariable Long id,
                                                        @RequestBody Ordonnance ordonnance) {
        return ResponseEntity.ok(ordonnanceUseCase.updateOrdonnance(id, ordonnance));
    }

    @PostMapping("/{id}/dispenser")
    public ResponseEntity<Ordonnance> dispenserOrdonnance(@PathVariable Long id) {
        return ResponseEntity.ok(ordonnanceUseCase.dispenserOrdonnance(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteOrdonnance(@PathVariable Long id) {
        ordonnanceUseCase.deleteOrdonnance(id);
        return ResponseEntity.noContent().build();
    }
}
