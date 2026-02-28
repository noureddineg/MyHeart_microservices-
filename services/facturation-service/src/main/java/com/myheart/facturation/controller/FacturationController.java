package com.myheart.facturation.controller;

import com.myheart.facturation.dto.PaiementDto;
import com.myheart.facturation.entity.Facture;
import com.myheart.facturation.service.FacturationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/factures")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class FacturationController {

    private final FacturationService facturationService;

    @PostMapping
    public ResponseEntity<Facture> createFacture(@RequestBody Facture facture) {
        return ResponseEntity.status(HttpStatus.CREATED).body(facturationService.createFacture(facture));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Facture> getFacture(@PathVariable Long id) {
        return ResponseEntity.ok(facturationService.getFactureById(id));
    }

    @GetMapping
    public ResponseEntity<List<Facture>> getAllFactures() {
        return ResponseEntity.ok(facturationService.getAllFactures());
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Facture>> getFacturesByPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(facturationService.getFacturesByPatient(patientId));
    }

    @PostMapping("/{id}/payer")
    public ResponseEntity<Facture> payerFacture(@PathVariable Long id,
                                                 @RequestBody PaiementDto paiementDto) {
        return ResponseEntity.ok(facturationService.payerFacture(id, paiementDto.getMontant(),
                paiementDto.getModePaiement()));
    }

    @PostMapping("/{id}/annuler")
    public ResponseEntity<Facture> annulerFacture(@PathVariable Long id) {
        return ResponseEntity.ok(facturationService.annulerFacture(id));
    }
}
