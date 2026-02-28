package com.myheart.medecin.adapter.in.web;

import com.myheart.medecin.application.dto.MedecinRequest;
import com.myheart.medecin.application.dto.MedecinResponse;
import com.myheart.medecin.application.usecase.MedecinApplicationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/medecins")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class MedecinController {

    private final MedecinApplicationService medecinApplicationService;

    @PostMapping
    public ResponseEntity<MedecinResponse> createMedecin(@Valid @RequestBody MedecinRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(medecinApplicationService.createMedecin(request));
    }

    @GetMapping("/{id}")
    public ResponseEntity<MedecinResponse> getMedecin(@PathVariable Long id) {
        return medecinApplicationService.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<MedecinResponse> getMedecinByUserId(@PathVariable Long userId) {
        return medecinApplicationService.findByUserId(userId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping
    public ResponseEntity<List<MedecinResponse>> getAllMedecins(
            @RequestParam(required = false) String specialite,
            @RequestParam(required = false) String ville) {
        if (specialite != null) {
            return ResponseEntity.ok(medecinApplicationService.findBySpecialite(specialite));
        }
        if (ville != null) {
            return ResponseEntity.ok(medecinApplicationService.findByVille(ville));
        }
        return ResponseEntity.ok(medecinApplicationService.findAll());
    }

    @PutMapping("/{id}")
    public ResponseEntity<MedecinResponse> updateMedecin(@PathVariable Long id,
                                                          @Valid @RequestBody MedecinRequest request) {
        return ResponseEntity.ok(medecinApplicationService.updateMedecin(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteMedecin(@PathVariable Long id) {
        medecinApplicationService.deleteMedecin(id);
        return ResponseEntity.noContent().build();
    }
}
