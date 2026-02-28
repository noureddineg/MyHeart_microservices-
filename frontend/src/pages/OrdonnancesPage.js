import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Alert, CircularProgress, Typography,
  IconButton, Tooltip, TextField, Button
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import CrudModal from '../components/CrudModal';
import { pharmacieService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const statutColor = { EN_ATTENTE: 'warning', DISPENSEE: 'success', EXPIREE: 'error', ANNULEE: 'default' };
const emptyForm = { patientId: '', medecinId: '', medicaments: [{ nom: '', dosage: '', duree: '' }], instructions: '' };

export default function OrdonnancesPage() {
  const { user } = useAuth();
  const [ordonnances, setOrdonnances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openCreate, setOpenCreate] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const isMedecin = user?.role === 'MEDECIN';
  const isPharmacien = user?.role === 'PHARMACIEN';
  const isAdmin = user?.role === 'ADMIN';

  useEffect(() => { load(); }, [user]);

  const load = async () => {
    setLoading(true);
    try {
      const r = await pharmacieService.getByPatient(user.userId);
      setOrdonnances(Array.isArray(r.data) ? r.data : []);
    } catch { setError('Impossible de charger les ordonnances'); }
    finally { setLoading(false); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await pharmacieService.create({ ...form, medecinId: user.userId });
      setSuccess('Ordonnance créée !');
      setOpenCreate(false);
      setForm(emptyForm);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    } finally { setSaving(false); }
  };

  const handleDispenser = async (id) => {
    try {
      await pharmacieService.dispenser(id);
      setSuccess('Ordonnance dispensée !');
      load();
    } catch { setError('Erreur dispensation'); }
  };

  const addMedicament = () => setForm({ ...form, medicaments: [...form.medicaments, { nom: '', dosage: '', duree: '' }] });
  const updateMed = (i, field, val) => {
    const meds = [...form.medicaments];
    meds[i] = { ...meds[i], [field]: val };
    setForm({ ...form, medicaments: meds });
  };

  return (
    <Layout>
      <PageHeader title="Ordonnances" subtitle={`${ordonnances.length} ordonnances`}
        onAdd={isMedecin ? () => setOpenCreate(true) : undefined}
        addLabel="Nouvelle ordonnance" />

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
                    <TableCell><strong>#</strong></TableCell>
                    <TableCell><strong>Médecin ID</strong></TableCell>
                    <TableCell><strong>Médicaments</strong></TableCell>
                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Statut</strong></TableCell>
                    <TableCell align="right"><strong>Actions</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {ordonnances.length === 0 ? (
                    <TableRow><TableCell colSpan={6} align="center" sx={{ py: 4, color: 'text.secondary' }}>Aucune ordonnance</TableCell></TableRow>
                  ) : ordonnances.map(o => (
                    <TableRow key={o.id} hover>
                      <TableCell><Typography fontWeight={600}>#{o.id}</Typography></TableCell>
                      <TableCell>Dr. #{o.medecinId}</TableCell>
                      <TableCell>
                        {Array.isArray(o.medicaments) ? o.medicaments.map((m, i) => (
                          <Chip key={i} label={m.nom || m} size="small" variant="outlined" sx={{ mr: 0.5, mb: 0.5 }} />
                        )) : '—'}
                      </TableCell>
                      <TableCell>{o.dateCreation ? new Date(o.dateCreation).toLocaleDateString('fr-FR') : '—'}</TableCell>
                      <TableCell><Chip label={o.statut || 'EN_ATTENTE'} color={statutColor[o.statut] || 'default'} size="small" /></TableCell>
                      <TableCell align="right">
                        <Tooltip title="Voir le détail">
                          <IconButton size="small" onClick={() => { setSelected(o); setOpenView(true); }}>
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        {isPharmacien && o.statut === 'EN_ATTENTE' && (
                          <Tooltip title="Dispenser">
                            <IconButton size="small" color="success" onClick={() => handleDispenser(o.id)}>
                              <CheckCircleIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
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

      {/* Create Modal */}
      <CrudModal open={openCreate} onClose={() => setOpenCreate(false)} title="Nouvelle Ordonnance"
        onSubmit={handleCreate} loading={saving}>
        <TextField label="Patient ID" fullWidth margin="normal" required value={form.patientId}
          onChange={e => setForm({ ...form, patientId: e.target.value })} />
        <Box mt={2} mb={1}>
          <Typography variant="subtitle2" fontWeight={600}>Médicaments</Typography>
          {form.medicaments.map((m, i) => (
            <Box key={i} display="flex" gap={1} mt={1}>
              <TextField label="Médicament" size="small" value={m.nom} onChange={e => updateMed(i, 'nom', e.target.value)} sx={{ flex: 2 }} required />
              <TextField label="Dosage" size="small" value={m.dosage} onChange={e => updateMed(i, 'dosage', e.target.value)} sx={{ flex: 1 }} />
              <TextField label="Durée" size="small" value={m.duree} onChange={e => updateMed(i, 'duree', e.target.value)} sx={{ flex: 1 }} />
            </Box>
          ))}
          <Button size="small" onClick={addMedicament} sx={{ mt: 1 }}>+ Ajouter un médicament</Button>
        </Box>
        <TextField label="Instructions" fullWidth margin="normal" multiline rows={2}
          value={form.instructions} onChange={e => setForm({ ...form, instructions: e.target.value })} />
      </CrudModal>

      {/* View Modal */}
      <CrudModal open={openView} onClose={() => setOpenView(false)}
        title={`Ordonnance #${selected?.id}`}
        onSubmit={(e) => { e.preventDefault(); setOpenView(false); }}
        loading={false} submitLabel="Fermer">
        {selected && (
          <Box>
            <Typography variant="caption" fontWeight={700} color="text.secondary">MÉDICAMENTS PRESCRITS</Typography>
            {Array.isArray(selected.medicaments) ? selected.medicaments.map((m, i) => (
              <Box key={i} sx={{ bgcolor: '#f8fafc', p: 1.5, borderRadius: 2, mb: 1, mt: 1 }}>
                <Typography fontWeight={600}>{m.nom || m}</Typography>
                {m.dosage && <Typography variant="body2" color="text.secondary">Dosage: {m.dosage}</Typography>}
                {m.duree && <Typography variant="body2" color="text.secondary">Durée: {m.duree}</Typography>}
              </Box>
            )) : <Typography>{selected.medicaments}</Typography>}
            {selected.instructions && (
              <Box mt={2}>
                <Typography variant="caption" fontWeight={700} color="text.secondary">INSTRUCTIONS</Typography>
                <Typography mt={0.5}>{selected.instructions}</Typography>
              </Box>
            )}
          </Box>
        )}
      </CrudModal>
    </Layout>
  );
}
