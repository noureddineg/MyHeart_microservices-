const express = require('express');
const router = express.Router();
const rdvController = require('../controllers/rdvController');

router.post('/', rdvController.createRendezVous);
router.get('/', rdvController.getAllRendezVous);
router.get('/:id', rdvController.getRendezVousById);
router.get('/patient/:patientId', rdvController.getRendezVousByPatient);
router.get('/medecin/:medecinId', rdvController.getRendezVousByMedecin);
router.patch('/:id/statut', rdvController.updateStatut);
router.delete('/:id', rdvController.annulerRendezVous);

module.exports = router;
