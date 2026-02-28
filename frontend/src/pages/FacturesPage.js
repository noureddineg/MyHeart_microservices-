import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, Alert, CircularProgress, Typography,
  IconButton, Tooltip, TextField, MenuItem, Button
} from '@mui/material';
import PaymentIcon from '@mui/icons-material/Payment';
import AddIcon from '@mui/icons-material/Add';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import CrudModal from '../components/CrudModal';
import { facturationService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const statutColor = { EN_ATTENTE: 'warning', PAYEE: 'success', ANNULEE: 'error', PARTIELLEMENT_PAYEE: 'info' };
const MODES = ['CARTE', 'ESPECES', 'VIREMENT', 'CHEQUE', 'ASSURANCE'];

export default function FacturesPage() {
  const { user } = useAuth();
  const [factures, setFactures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openPay, setOpenPay] = useState(false);
  const [openNew, setOpenNew] = useState(false);
  const [selectedFacture, setSelectedFacture] = useState(null);
  const [payForm, setPayForm] = useState({ montant: '', modePaiement: 'CARTE' });
  const [newForm, setNewForm] = useState({ patientId: '', medecinId: '', montantTotal: '', description: '' });

  const isAdmin = user?.role === 'ADMIN';

  useEffect(() => { load(); }, [user]);

  const load = async () => {
    setLoading(true);
    try {
      let r;
      if (isAdmin) r = await facturationService.getAll();
      else r = await facturationService.getByPatient(user.userId);
      setFactures(Array.isArray(r.data) ? r.data : []);
    } catch { setError('Impossible de charger les factures'); }
    finally { setLoading(false); }
  };

  const handlePay = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await facturationService.payer(selectedFacture.id, payForm);
      setSuccess('Paiement enregistré !');
      setOpenPay(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur paiement');
    } finally { setSaving(false); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await facturationService.create(newForm);
      setSuccess('Facture créée !');
      setOpenNew(false);
      setNewForm({ patientId: '', medecinId: '', montantTotal: '', description: '' });
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur création');
    } finally { setSaving(false); }
  };

  const totalDu = factures.filter(f => f.statut === 'EN_ATTENTE').reduce((s, f) => s + (f.montantTotal || 0), 0);

  return (
    <Layout>
      <PageHeader title="Facturation" subtitle={`${factures.length} factures — Total dû: ${totalDu.toFixed(2)} MAD`}
        onAdd={isAdmin ? () => setOpenNew(true) : undefined} addLabel="Nouvelle facture" />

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
                    {isAdmin && <TableCell><strong>Patient ID</strong></TableCell>}
                    <TableCell><strong>Description</strong></TableCell>
                    <TableCell><strong>Montant (MAD)</strong></TableCell>
                    <TableCell><strong>Date</strong></TableCell>
                    <TableCell><strong>Statut</strong></TableCell>
                    <TableCell align="right"><strong>Actions</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {factures.length === 0 ? (
                    <TableRow><TableCell colSpan={7} align="center" sx={{ py: 4, color: 'text.secondary' }}>Aucune facture</TableCell></TableRow>
                  ) : factures.map(f => (
                    <TableRow key={f.id} hover>
                      <TableCell><Typography variant="body2" fontWeight={600}>#{f.id}</Typography></TableCell>
                      {isAdmin && <TableCell>{f.patientId}</TableCell>}
                      <TableCell>{f.description || f.rendezVousId ? `RDV #${f.rendezVousId}` : '—'}</TableCell>
                      <TableCell><Typography fontWeight={600} color={f.statut === 'PAYEE' ? 'success.main' : 'error.main'}>{(f.montantTotal || 0).toFixed(2)}</Typography></TableCell>
                      <TableCell>{f.dateCreation ? new Date(f.dateCreation).toLocaleDateString('fr-FR') : '—'}</TableCell>
                      <TableCell><Chip label={f.statut} color={statutColor[f.statut] || 'default'} size="small" /></TableCell>
                      <TableCell align="right">
                        {f.statut === 'EN_ATTENTE' && (
                          <Tooltip title="Enregistrer un paiement">
                            <Button size="small" variant="outlined" color="success" startIcon={<PaymentIcon />}
                              onClick={() => { setSelectedFacture(f); setPayForm({ montant: f.montantTotal, modePaiement: 'CARTE' }); setOpenPay(true); }}>
                              Payer
                            </Button>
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

      {/* Modal Paiement */}
      <CrudModal open={openPay} onClose={() => setOpenPay(false)} title={`Paiement — Facture #${selectedFacture?.id}`}
        onSubmit={handlePay} loading={saving} submitLabel="Confirmer le paiement">
        <TextField label="Montant (MAD)" type="number" fullWidth margin="normal" required
          value={payForm.montant} onChange={e => setPayForm({ ...payForm, montant: e.target.value })} />
        <TextField select label="Mode de paiement" fullWidth margin="normal" required
          value={payForm.modePaiement} onChange={e => setPayForm({ ...payForm, modePaiement: e.target.value })}>
          {MODES.map(m => <MenuItem key={m} value={m}>{m}</MenuItem>)}
        </TextField>
      </CrudModal>

      {/* Modal Nouvelle Facture */}
      <CrudModal open={openNew} onClose={() => setOpenNew(false)} title="Nouvelle Facture"
        onSubmit={handleCreate} loading={saving} submitLabel="Créer la facture">
        <Box display="flex" gap={2}>
          <TextField label="Patient ID" fullWidth margin="normal" required value={newForm.patientId} onChange={e => setNewForm({ ...newForm, patientId: e.target.value })} />
          <TextField label="Médecin ID" fullWidth margin="normal" value={newForm.medecinId} onChange={e => setNewForm({ ...newForm, medecinId: e.target.value })} />
        </Box>
        <TextField label="Montant total (MAD)" type="number" fullWidth margin="normal" required value={newForm.montantTotal} onChange={e => setNewForm({ ...newForm, montantTotal: e.target.value })} />
        <TextField label="Description" fullWidth margin="normal" multiline rows={2} value={newForm.description} onChange={e => setNewForm({ ...newForm, description: e.target.value })} />
      </CrudModal>
    </Layout>
  );
}
