import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Alert, CircularProgress, Typography,
  IconButton, Tooltip, TextField, MenuItem
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import CrudModal from '../components/CrudModal';
import { laboService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const TYPES = ['Numération Formule Sanguine', 'Bilan Lipidique', 'Glycémie', 'Bilan Rénal', 'Bilan Hépatique', 'Urines ECBU', 'Bilan Thyroïdien', 'Sérologie', 'Autre'];
const emptyForm = { patientId: '', typeAnalyse: '', resultats: '', commentaires: '', dateAnalyse: new Date().toISOString().split('T')[0] };

export default function LaboPage() {
  const { user } = useAuth();
  const [rapports, setRapports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [selectedRapport, setSelectedRapport] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const isLabo = user?.role === 'LABORANTIN';
  const isMedecin = user?.role === 'MEDECIN';
  const isAdmin = user?.role === 'ADMIN';
  const canCreate = isLabo || isAdmin || isMedecin;

  useEffect(() => { load(); }, [user]);

  const load = async () => {
    setLoading(true);
    try {
      const r = await laboService.getByPatient(user.userId);
      setRapports(Array.isArray(r.data) ? r.data : []);
    } catch { setError('Impossible de charger les analyses'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await laboService.create(form);
      setSuccess('Rapport créé !');
      setOpenModal(false);
      setForm(emptyForm);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    } finally { setSaving(false); }
  };

  return (
    <Layout>
      <PageHeader title="Analyses & Laboratoire" subtitle={`${rapports.length} rapports disponibles`}
        onAdd={canCreate ? () => { setForm({ ...emptyForm, patientId: user.userId }); setOpenModal(true); } : undefined}
        addLabel="Nouveau rapport" />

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
                    <TableCell><strong>Type d'analyse</strong></TableCell>
                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Résultats (aperçu)</strong></TableCell>
                    <TableCell><strong>Statut</strong></TableCell>
                    <TableCell align="right"><strong>Actions</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {rapports.length === 0 ? (
                    <TableRow><TableCell colSpan={5} align="center" sx={{ py: 4, color: 'text.secondary' }}>Aucune analyse</TableCell></TableRow>
                  ) : rapports.map(r => (
                    <TableRow key={r.id || r._id} hover>
                      <TableCell><Typography variant="body2" fontWeight={600}>{r.typeAnalyse}</Typography></TableCell>
                      <TableCell>{r.dateAnalyse ? new Date(r.dateAnalyse).toLocaleDateString('fr-FR') : '—'}</TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary" noWrap sx={{ maxWidth: 250 }}>
                          {r.resultats ? r.resultats.substring(0, 80) + '…' : '—'}
                        </Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={r.statut || 'DISPONIBLE'} size="small" color="success" />
                      </TableCell>
                      <TableCell align="right">
                        <Tooltip title="Voir le rapport">
                          <IconButton size="small" onClick={() => { setSelectedRapport(r); setOpenView(true); }}>
                            <VisibilityIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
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
      <CrudModal open={openModal} onClose={() => setOpenModal(false)} title="Nouveau Rapport d'Analyse"
        onSubmit={handleSubmit} loading={saving}>
        {(isAdmin || isMedecin) && (
          <TextField label="Patient ID" fullWidth margin="normal" required value={form.patientId}
            onChange={e => setForm({ ...form, patientId: e.target.value })} />
        )}
        <TextField select label="Type d'analyse" fullWidth margin="normal" required value={form.typeAnalyse}
          onChange={e => setForm({ ...form, typeAnalyse: e.target.value })}>
          {TYPES.map(t => <MenuItem key={t} value={t}>{t}</MenuItem>)}
        </TextField>
        <TextField label="Date d'analyse" type="date" fullWidth margin="normal" required InputLabelProps={{ shrink: true }}
          value={form.dateAnalyse} onChange={e => setForm({ ...form, dateAnalyse: e.target.value })} />
        <TextField label="Résultats" fullWidth margin="normal" required multiline rows={4}
          value={form.resultats} onChange={e => setForm({ ...form, resultats: e.target.value })}
          placeholder="Ex: Hémoglobine: 13.5 g/dL (N), Leucocytes: 7.2 G/L (N)..." />
        <TextField label="Commentaires / Interprétation" fullWidth margin="normal" multiline rows={2}
          value={form.commentaires} onChange={e => setForm({ ...form, commentaires: e.target.value })} />
      </CrudModal>

      {/* View Modal */}
      <CrudModal open={openView} onClose={() => setOpenView(false)}
        title={`Rapport — ${selectedRapport?.typeAnalyse}`}
        onSubmit={(e) => { e.preventDefault(); setOpenView(false); }}
        loading={false} submitLabel="Fermer">
        {selectedRapport && (
          <Box>
            <Typography variant="caption" fontWeight={700} color="text.secondary">DATE</Typography>
            <Typography mb={2}>{selectedRapport.dateAnalyse ? new Date(selectedRapport.dateAnalyse).toLocaleDateString('fr-FR') : '—'}</Typography>
            <Typography variant="caption" fontWeight={700} color="text.secondary">RÉSULTATS</Typography>
            <Box sx={{ bgcolor: '#f8fafc', p: 2, borderRadius: 2, mb: 2, fontFamily: 'monospace', fontSize: 13, whiteSpace: 'pre-wrap' }}>
              {selectedRapport.resultats || '—'}
            </Box>
            {selectedRapport.commentaires && <>
              <Typography variant="caption" fontWeight={700} color="text.secondary">COMMENTAIRES</Typography>
              <Typography>{selectedRapport.commentaires}</Typography>
            </>}
          </Box>
        )}
      </CrudModal>
    </Layout>
  );
}
