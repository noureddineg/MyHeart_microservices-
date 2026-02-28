import axios from 'axios';

const AUTH_URL = process.env.REACT_APP_AUTH_URL || 'http://localhost:8080';
const PATIENT_URL = process.env.REACT_APP_PATIENT_URL || 'http://localhost:8081';
const MEDECIN_URL = process.env.REACT_APP_MEDECIN_URL || 'http://localhost:8082';
const DOSSIER_URL = process.env.REACT_APP_DOSSIER_URL || 'http://localhost:8083';
const RDV_URL = process.env.REACT_APP_RDV_URL || 'http://localhost:3000';
const FACTURATION_URL = process.env.REACT_APP_FACTURATION_URL || 'http://localhost:8085';
const LABO_URL = process.env.REACT_APP_LABO_URL || 'http://localhost:8000';
const PHARMACIE_URL = process.env.REACT_APP_PHARMACIE_URL || 'http://localhost:8086';

const h = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

// AUTH SERVICE
export const authService = {
  register: (data) => axios.post(`${AUTH_URL}/api/auth/register`, data),
  login: (data) => axios.post(`${AUTH_URL}/api/auth/login`, data),
  validateToken: (token) => axios.post(`${AUTH_URL}/api/auth/validate`, { token }),
};

// PATIENT SERVICE
export const patientService = {
  create: (data) => axios.post(`${PATIENT_URL}/api/patients`, data, { headers: h() }),
  getById: (id) => axios.get(`${PATIENT_URL}/api/patients/${id}`, { headers: h() }),
  getByUserId: (userId) => axios.get(`${PATIENT_URL}/api/patients/user/${userId}`, { headers: h() }),
  getAll: () => axios.get(`${PATIENT_URL}/api/patients`, { headers: h() }),
  update: (id, data) => axios.put(`${PATIENT_URL}/api/patients/${id}`, data, { headers: h() }),
  delete: (id) => axios.delete(`${PATIENT_URL}/api/patients/${id}`, { headers: h() }),
};

// MEDECIN SERVICE
export const medecinService = {
  create: (data) => axios.post(`${MEDECIN_URL}/api/medecins`, data, { headers: h() }),
  getById: (id) => axios.get(`${MEDECIN_URL}/api/medecins/${id}`, { headers: h() }),
  getByUserId: (userId) => axios.get(`${MEDECIN_URL}/api/medecins/user/${userId}`, { headers: h() }),
  getAll: (params) => axios.get(`${MEDECIN_URL}/api/medecins`, { params, headers: h() }),
  update: (id, data) => axios.put(`${MEDECIN_URL}/api/medecins/${id}`, data, { headers: h() }),
  delete: (id) => axios.delete(`${MEDECIN_URL}/api/medecins/${id}`, { headers: h() }),
};

// DOSSIER SERVICE
export const dossierService = {
  create: (data) => axios.post(`${DOSSIER_URL}/api/dossiers`, data, { headers: h() }),
  getByPatientId: (patientId) => axios.get(`${DOSSIER_URL}/api/dossiers/patient/${patientId}`, { headers: h() }),
  update: (id, data) => axios.put(`${DOSSIER_URL}/api/dossiers/${id}`, data, { headers: h() }),
  addConsultation: (dossierId, data) => axios.post(`${DOSSIER_URL}/api/dossiers/${dossierId}/consultations`, data, { headers: h() }),
  getConsultations: (dossierId) => axios.get(`${DOSSIER_URL}/api/dossiers/${dossierId}/consultations`, { headers: h() }),
};

// RDV SERVICE
export const rdvService = {
  create: (data) => axios.post(`${RDV_URL}/api/rdv`, data, { headers: h() }),
  getAll: () => axios.get(`${RDV_URL}/api/rdv`, { headers: h() }),
  getById: (id) => axios.get(`${RDV_URL}/api/rdv/${id}`, { headers: h() }),
  getByPatient: (patientId) => axios.get(`${RDV_URL}/api/rdv/patient/${patientId}`, { headers: h() }),
  getByMedecin: (medecinId) => axios.get(`${RDV_URL}/api/rdv/medecin/${medecinId}`, { headers: h() }),
  updateStatut: (id, data) => axios.patch(`${RDV_URL}/api/rdv/${id}/statut`, data, { headers: h() }),
  annuler: (id) => axios.delete(`${RDV_URL}/api/rdv/${id}`, { headers: h() }),
};

// FACTURATION SERVICE
export const facturationService = {
  create: (data) => axios.post(`${FACTURATION_URL}/api/factures`, data, { headers: h() }),
  getById: (id) => axios.get(`${FACTURATION_URL}/api/factures/${id}`, { headers: h() }),
  getByPatient: (patientId) => axios.get(`${FACTURATION_URL}/api/factures/patient/${patientId}`, { headers: h() }),
  getAll: () => axios.get(`${FACTURATION_URL}/api/factures`, { headers: h() }),
  payer: (id, data) => axios.post(`${FACTURATION_URL}/api/factures/${id}/payer`, data, { headers: h() }),
};

// LABO SERVICE
export const laboService = {
  create: (data) => axios.post(`${LABO_URL}/api/labo/rapports`, data, { headers: h() }),
  getById: (id) => axios.get(`${LABO_URL}/api/labo/rapports/${id}`, { headers: h() }),
  getByPatient: (patientId) => axios.get(`${LABO_URL}/api/labo/patient/${patientId}`, { headers: h() }),
  update: (id, data) => axios.put(`${LABO_URL}/api/labo/rapports/${id}`, data, { headers: h() }),
};

// PHARMACIE SERVICE
export const pharmacieService = {
  create: (data) => axios.post(`${PHARMACIE_URL}/api/ordonnances`, data, { headers: h() }),
  getById: (id) => axios.get(`${PHARMACIE_URL}/api/ordonnances/${id}`, { headers: h() }),
  getByPatient: (patientId) => axios.get(`${PHARMACIE_URL}/api/ordonnances/patient/${patientId}`, { headers: h() }),
  dispenser: (id) => axios.post(`${PHARMACIE_URL}/api/ordonnances/${id}/dispenser`, {}, { headers: h() }),
};
