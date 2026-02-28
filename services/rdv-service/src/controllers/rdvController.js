const RendezVous = require('../models/RendezVous');
const axios = require('axios');

const FACTURATION_URL = process.env.FACTURATION_SERVICE_URL || 'http://localhost:8085';

// Créer un rendez-vous
exports.createRendezVous = async (req, res) => {
  try {
    const { patientId, medecinId, dateRdv, heureDebut, heureFin, motif } = req.body;

    const rdv = await RendezVous.create({
      patientId, medecinId, dateRdv, heureDebut, heureFin, motif,
      statut: 'PLANIFIE'
    });

    // Appel REST vers le service facturation pour créer une facture associée
    try {
      const factureResponse = await axios.post(`${FACTURATION_URL}/api/factures`, {
        patientId,
        medecinId,
        rendezVousId: rdv.id,
        statut: 'EN_ATTENTE'
      });

      // Lier la facture au RDV
      await rdv.update({ factureId: factureResponse.data.id });
    } catch (factureError) {
      console.warn('Avertissement: Impossible de créer la facture:', factureError.message);
    }

    res.status(201).json(rdv);
  } catch (error) {
    console.error('Erreur création RDV:', error);
    res.status(500).json({ error: 'Erreur serveur lors de la création du RDV' });
  }
};

// Récupérer tous les RDV
exports.getAllRendezVous = async (req, res) => {
  try {
    const rdvs = await RendezVous.findAll({ order: [['date_rdv', 'ASC']] });
    res.json(rdvs);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer un RDV par ID
exports.getRendezVousById = async (req, res) => {
  try {
    const rdv = await RendezVous.findByPk(req.params.id);
    if (!rdv) return res.status(404).json({ error: 'Rendez-vous non trouvé' });
    res.json(rdv);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer les RDV d'un patient
exports.getRendezVousByPatient = async (req, res) => {
  try {
    const rdvs = await RendezVous.findAll({
      where: { patientId: req.params.patientId },
      order: [['date_rdv', 'DESC']]
    });
    res.json(rdvs);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Récupérer les RDV d'un médecin
exports.getRendezVousByMedecin = async (req, res) => {
  try {
    const rdvs = await RendezVous.findAll({
      where: { medecinId: req.params.medecinId },
      order: [['date_rdv', 'ASC']]
    });
    res.json(rdvs);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Mettre à jour le statut d'un RDV
exports.updateStatut = async (req, res) => {
  try {
    const rdv = await RendezVous.findByPk(req.params.id);
    if (!rdv) return res.status(404).json({ error: 'Rendez-vous non trouvé' });

    await rdv.update({ statut: req.body.statut, notes: req.body.notes });
    res.json(rdv);
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};

// Annuler un RDV
exports.annulerRendezVous = async (req, res) => {
  try {
    const rdv = await RendezVous.findByPk(req.params.id);
    if (!rdv) return res.status(404).json({ error: 'Rendez-vous non trouvé' });

    await rdv.update({ statut: 'ANNULE' });
    res.json({ message: 'Rendez-vous annulé avec succès', rdv });
  } catch (error) {
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
