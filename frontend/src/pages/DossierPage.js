import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Typography, Chip, Alert, CircularProgress,
  Accordion, AccordionSummary, AccordionDetails, Button, TextField, Divider
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import AddIcon from '@mui/icons-material/Add';
import FolderSharedIcon from '@mui/icons-material/FolderShared';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import CrudModal from '../components/CrudModal';
import { dossierService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const emptyConsult = { diagnostic: '', traitement: '', notes: '', dateConsultation: new Date().toISOString().split('T')[0] };

export default function DossierPage() {
  const { user } = useAuth();
  const [dossier, setDossier] = useState(null);
  const [consultations, setConsultations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openConsult, setOpenConsult] = useState(false);
  const [consultForm, setConsultForm] = useState(emptyConsult);

  const isMedecin = user?.role === 'MEDECIN';

  useEffect(() => { load(); }, [user]);

  const load = async () => {
    setLoading(true);
    try {
      const r = await dossierService.getByPatientId(user.userId);
      setDossier(r.data);
      if (r.data?.id) {
        const rc = await dossierService.getConsultations(r.data.id);
        setConsultations(Array.isArray(rc.data) ? rc.data : []);
      }
    } catch (err) {
      if (err.response?.status === 404) setDossier(null);
      else setError('Erreur chargement dossier');
    } finally { setLoading(false); }
  };

  const handleAddConsultation = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await dossierService.addConsultation(dossier.id, { ...consultForm, medecinId: user.userId });
      setSuccess('Consultation ajoutée !');
      setOpenConsult(false);
      setConsultForm(emptyConsult);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    } finally { setSaving(false); }
  };

  if (loading) return <Layout><Box display="flex" justifyContent="center" p={6}><CircularProgress /></Box></Layout>;

  return (
    <Layout>
      <PageHeader title="Dossier Médical"
        onAdd={isMedecin && dossier ? () => setOpenConsult(true) : undefined}
        addLabel="Ajouter une consultation" />

      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>{success}</Alert>}

      {!dossier ? (
        <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3, p: 4, textAlign: 'center' }}>
          <FolderSharedIcon sx={{ fontSize: 60, color: '#cbd5e1', mb: 2 }} />
          <Typography color="text.secondary">Aucun dossier médical trouvé.</Typography>
        </Card>
      ) : (
        <>
          {/* Info dossier */}
          <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3, mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} gutterBottom>Informations générales</Typography>
              <Box display="flex" gap={2} flexWrap="wrap">
                {dossier.groupeSanguin && <Chip label={`Groupe: ${dossier.groupeSanguin}`} color="error" />}
                {dossier.allergies && <Chip label={`Allergies: ${dossier.allergies}`} color="warning" variant="outlined" />}
                {dossier.antecedents && <Chip label={`Antécédents: ${dossier.antecedents}`} variant="outlined" />}
              </Box>
              {dossier.maladiesChroniques && (
                <Box mt={2}>
                  <Typography variant="body2" fontWeight={600}>Maladies chroniques:</Typography>
                  <Typography variant="body2" color="text.secondary">{dossier.maladiesChroniques}</Typography>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Consultations */}
          <Typography variant="h6" fontWeight={700} mb={2}>
            Historique des consultations ({consultations.length})
          </Typography>
          {consultations.length === 0 ? (
            <Typography color="text.secondary">Aucune consultation enregistrée.</Typography>
          ) : consultations.map((c, i) => (
            <Accordion key={c.id || i} elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: '12px !important', mb: 1, '&:before': { display: 'none' } }}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Box display="flex" alignItems="center" gap={2} width="100%">
                  <Typography fontWeight={600}>{c.dateConsultation || `Consultation #${i + 1}`}</Typography>
                  {c.diagnostic && <Chip label={c.diagnostic} size="small" color="primary" variant="outlined" />}
                  <Typography variant="caption" color="text.secondary" sx={{ ml: 'auto' }}>
                    Médecin #{c.medecinId}
                  </Typography>
                </Box>
              </AccordionSummary>
              <AccordionDetails sx={{ bgcolor: '#f8fafc', borderRadius: 2 }}>
                {c.diagnostic && <Box mb={1}><Typography variant="caption" fontWeight={700} color="text.secondary">DIAGNOSTIC</Typography><Typography>{c.diagnostic}</Typography></Box>}
                {c.traitement && <Box mb={1}><Divider sx={{ my: 1 }} /><Typography variant="caption" fontWeight={700} color="text.secondary">TRAITEMENT</Typography><Typography>{c.traitement}</Typography></Box>}
                {c.notes && <Box><Divider sx={{ my: 1 }} /><Typography variant="caption" fontWeight={700} color="text.secondary">NOTES</Typography><Typography>{c.notes}</Typography></Box>}
              </AccordionDetails>
            </Accordion>
          ))}
        </>
      )}

      <CrudModal open={openConsult} onClose={() => setOpenConsult(false)} title="Nouvelle Consultation"
        onSubmit={handleAddConsultation} loading={saving}>
        <TextField label="Date" type="date" fullWidth margin="normal" required InputLabelProps={{ shrink: true }}
          value={consultForm.dateConsultation} onChange={e => setConsultForm({ ...consultForm, dateConsultation: e.target.value })} />
        <TextField label="Diagnostic" fullWidth margin="normal" required multiline rows={2}
          value={consultForm.diagnostic} onChange={e => setConsultForm({ ...consultForm, diagnostic: e.target.value })} />
        <TextField label="Traitement prescrit" fullWidth margin="normal" multiline rows={2}
          value={consultForm.traitement} onChange={e => setConsultForm({ ...consultForm, traitement: e.target.value })} />
        <TextField label="Notes / Observations" fullWidth margin="normal" multiline rows={3}
          value={consultForm.notes} onChange={e => setConsultForm({ ...consultForm, notes: e.target.value })} />
      </CrudModal>
    </Layout>
  );
}
