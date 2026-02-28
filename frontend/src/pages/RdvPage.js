import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Chip, Button, TextField, MenuItem,
  Alert, CircularProgress, Typography, IconButton, Tooltip
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import CrudModal from '../components/CrudModal';
import { rdvService, medecinService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const STATUTS = ['PLANIFIE', 'CONFIRME', 'ANNULE', 'TERMINE'];
const statutColor = { PLANIFIE: 'info', CONFIRME: 'success', ANNULE: 'error', TERMINE: 'default' };

const emptyForm = { medecinId: '', dateRdv: '', heureDebut: '', heureFin: '', motif: '' };

export default function RdvPage() {
  const { user } = useAuth();
  const [rdvs, setRdvs] = useState([]);
  const [medecins, setMedecins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [editRdv, setEditRdv] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const isPatient = user?.role === 'PATIENT';
  const isMedecin = user?.role === 'MEDECIN';

  useEffect(() => {
    load();
    medecinService.getAll().then(r => setMedecins(r.data)).catch(() => {});
  }, [user]);

  const load = async () => {
    setLoading(true);
    try {
      let r;
      if (isPatient) r = await rdvService.getByPatient(user.userId);
      else if (isMedecin) r = await rdvService.getByMedecin(user.userId);
      else r = await rdvService.getAll();
      setRdvs(Array.isArray(r.data) ? r.data : []);
    } catch { setError('Impossible de charger les rendez-vous'); }
    finally { setLoading(false); }
  };

  const handleOpen = (rdv = null) => {
    setEditRdv(rdv);
    setForm(rdv ? { medecinId: rdv.medecinId, dateRdv: rdv.dateRdv, heureDebut: rdv.heureDebut, heureFin: rdv.heureFin, motif: rdv.motif || '' } : emptyForm);
    setOpenModal(true);
    setError(''); setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, patientId: user.userId };
      if (editRdv) {
        await rdvService.updateStatut(editRdv.id, { statut: editRdv.statut, ...payload });
      } else {
        await rdvService.create(payload);
      }
      setSuccess(editRdv ? 'RDV modifié !' : 'RDV créé avec succès !');
      setOpenModal(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'enregistrement');
    } finally { setSaving(false); }
  };

  const handleAnnuler = async (id) => {
    if (!window.confirm('Annuler ce rendez-vous ?')) return;
    try {
      await rdvService.annuler(id);
      setSuccess('RDV annulé'); load();
    } catch { setError('Erreur lors de l\'annulation'); }
  };

  const handleStatut = async (id, statut) => {
    try {
      await rdvService.updateStatut(id, { statut });
      load();
    } catch { setError('Erreur mise à jour statut'); }
  };

  return (
    <Layout>
      <PageHeader
        title="Rendez-vous"
        subtitle={`${rdvs.length} rendez-vous au total`}
        onAdd={isPatient ? () => handleOpen() : undefined}
        addLabel="Nouveau RDV"
      />

      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>{success}</Alert>}

      <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3 }}>
        <CardContent sx={{ p: 0 }}>
          {loading ? (
            <Box display="flex" justifyContent="center" p={4}><CircularProgress /></Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#f8fafc' }}>
                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Horaire</strong></TableCell>
                    {!isMedecin && <TableCell><strong>Médecin</strong></TableCell>}
                    {isMedecin && <TableCell><strong>Patient ID</strong></TableCell>}
                    <TableCell><strong>Motif</strong></TableCell>
                    <TableCell><strong>Statut</strong></TableCell>
                    <TableCell align="right"><strong>Actions</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rdvs.length === 0 ? (
                    <TableRow><TableCell colSpan={6} align="center" sx={{ py: 4, color: 'text.secondary' }}>Aucun rendez-vous</TableCell></TableRow>
                  ) : rdvs.map(rdv => (
                    <TableRow key={rdv.id} hover>
                      <TableCell>{rdv.dateRdv}</TableCell>
                      <TableCell>{rdv.heureDebut} — {rdv.heureFin}</TableCell>
                      {!isMedecin && <TableCell>Dr. ID {rdv.medecinId}</TableCell>}
                      {isMedecin && <TableCell>Patient {rdv.patientId}</TableCell>}
                      <TableCell>{rdv.motif || '—'}</TableCell>
                      <TableCell>
                        <Chip label={rdv.statut} color={statutColor[rdv.statut] || 'default'} size="small" />
                      </TableCell>
                      <TableCell align="right">
                        {isMedecin && rdv.statut === 'PLANIFIE' && (
                          <Tooltip title="Confirmer"><Button size="small" color="success" onClick={() => handleStatut(rdv.id, 'CONFIRME')}>Confirmer</Button></Tooltip>
                        )}
                        {isMedecin && rdv.statut === 'CONFIRME' && (
                          <Tooltip title="Terminer"><Button size="small" color="primary" onClick={() => handleStatut(rdv.id, 'TERMINE')}>Terminer</Button></Tooltip>
                        )}
                        {isPatient && rdv.statut === 'PLANIFIE' && (
                          <>
                            <Tooltip title="Modifier"><IconButton size="small" onClick={() => handleOpen(rdv)}><EditIcon fontSize="small" /></IconButton></Tooltip>
                            <Tooltip title="Annuler"><IconButton size="small" color="error" onClick={() => handleAnnuler(rdv.id)}><DeleteIcon fontSize="small" /></IconButton></Tooltip>
                          </>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      <CrudModal open={openModal} onClose={() => setOpenModal(false)} title={editRdv ? 'Modifier le RDV' : 'Nouveau Rendez-vous'} onSubmit={handleSubmit} loading={saving}>
        <TextField select label="Médecin" fullWidth margin="normal" required value={form.medecinId} onChange={e => setForm({ ...form, medecinId: e.target.value })}>
          {medecins.map(m => <MenuItem key={m.id} value={m.id}>Dr. {m.firstName} {m.lastName} — {m.specialite}</MenuItem>)}
        </TextField>
        <TextField label="Date" type="date" fullWidth margin="normal" required InputLabelProps={{ shrink: true }} value={form.dateRdv} onChange={e => setForm({ ...form, dateRdv: e.target.value })} />
        <Box display="flex" gap={2}>
          <TextField label="Heure début" type="time" fullWidth margin="normal" required InputLabelProps={{ shrink: true }} value={form.heureDebut} onChange={e => setForm({ ...form, heureDebut: e.target.value })} />
          <TextField label="Heure fin" type="time" fullWidth margin="normal" required InputLabelProps={{ shrink: true }} value={form.heureFin} onChange={e => setForm({ ...form, heureFin: e.target.value })} />
        </Box>
        <TextField label="Motif" fullWidth margin="normal" multiline rows={3} value={form.motif} onChange={e => setForm({ ...form, motif: e.target.value })} />
      </CrudModal>
    </Layout>
  );
}
