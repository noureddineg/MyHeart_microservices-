const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const RendezVous = sequelize.define('RendezVous', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  patientId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'patient_id'
  },
  medecinId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    field: 'medecin_id'
  },
  dateRdv: {
    type: DataTypes.DATE,
    allowNull: false,
    field: 'date_rdv'
  },
  heureDebut: {
    type: DataTypes.TIME,
    allowNull: false,
    field: 'heure_debut'
  },
  heureFin: {
    type: DataTypes.TIME,
    allowNull: false,
    field: 'heure_fin'
  },
  motif: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  statut: {
    type: DataTypes.ENUM('PLANIFIE', 'CONFIRME', 'ANNULE', 'TERMINE'),
    defaultValue: 'PLANIFIE'
  },
  notes: {
    type: DataTypes.TEXT,
    allowNull: true
  },
  factureId: {
    type: DataTypes.INTEGER,
    allowNull: true,
    field: 'facture_id'
  }
}, {
  tableName: 'rendez_vous',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at'
});

module.exports = RendezVous;
