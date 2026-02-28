import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Grid, Typography, Chip, Button,
  TextField, MenuItem, Avatar, Alert, CircularProgress,
  IconButton, Tooltip, InputAdornment
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import MedicalServicesIcon from '@mui/icons-material/MedicalServices';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import CrudModal from '../components/CrudModal';
import { medecinService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const SPECIALITES = ['Cardiologie', 'Dermatologie', 'Neurologie', 'Pédiatrie', 'Radiologie', 'Chirurgie', 'Médecine générale', 'Gynécologie', 'Orthopédie', 'Ophtalmologie'];

const emptyForm = { firstName: '', lastName: '', specialite: '', ville: '', numeroRpps: '', telephone: '', email: '', description: '' };

export default function MedecinsPage() {
  const { user } = useAuth();
  const [medecins, setMedecins] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
  const [specialiteFilter, setSpecialiteFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [openModal, setOpenModal] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const isAdmin = user?.role === 'ADMIN';

  useEffect(() => { load(); }, []);

  useEffect(() => {
    let list = medecins;
    if (search) list = list.filter(m => `${m.firstName} ${m.lastName}`.toLowerCase().includes(search.toLowerCase()));
    if (specialiteFilter) list = list.filter(m => m.specialite === specialiteFilter);
    setFiltered(list);
  }, [medecins, search, specialiteFilter]);

  const load = async () => {
    setLoading(true);
    try {
      const r = await medecinService.getAll();
      setMedecins(Array.isArray(r.data) ? r.data : []);
    } catch { setError('Impossible de charger les médecins'); }
    finally { setLoading(false); }
  };

  const handleOpen = (item = null) => {
    setEditItem(item);
    setForm(item ? { firstName: item.firstName, lastName: item.lastName, specialite: item.specialite || '', ville: item.ville || '', numeroRpps: item.numeroRpps || '', telephone: item.telephone || '', email: item.email || '', description: item.description || '' } : emptyForm);
    setOpenModal(true);
    setError(''); setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editItem) await medecinService.update(editItem.id, form);
      else await medecinService.create(form);
      setSuccess(editItem ? 'Médecin modifié !' : 'Médecin ajouté !');
      setOpenModal(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce médecin ?')) return;
    try {
      await medecinService.delete(id);
      setSuccess('Médecin supprimé'); load();
    } catch { setError('Erreur suppression'); }
  };

  return (
    <Layout>
      <PageHeader title="Annuaire des Médecins" subtitle={`${filtered.length} médecins disponibles`}
        onAdd={isAdmin ? () => handleOpen() : undefined} addLabel="Ajouter un médecin" />

      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>{success}</Alert>}

      {/* Filters */}
      <Box display="flex" gap={2} mb={3}>
        <TextField placeholder="Rechercher un médecin…" size="small" value={search}
          onChange={e => setSearch(e.target.value)} sx={{ flex: 1 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> }} />
        <TextField select label="Spécialité" size="small" value={specialiteFilter}
          onChange={e => setSpecialiteFilter(e.target.value)} sx={{ minWidth: 200 }}>
          <MenuItem value="">Toutes</MenuItem>
          {SPECIALITES.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
      </Box>

      {loading ? (
        <Box display="flex" justifyContent="center" p={4}><CircularProgress /></Box>
      ) : (
        <Grid container spacing={2}>
          {filtered.length === 0 ? (
            <Grid item xs={12}><Typography color="text.secondary" align="center" py={4}>Aucun médecin trouvé</Typography></Grid>
          ) : filtered.map(m => (
            <Grid item xs={12} sm={6} md={4} key={m.id}>
              <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3, '&:hover': { borderColor: '#fca5a5', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }, transition: 'all 0.2s' }}>
                <CardContent>
                  <Box display="flex" alignItems="flex-start" gap={2}>
                    <Avatar sx={{ bgcolor: '#fee2e2', color: '#c62828', width: 48, height: 48 }}>
                      <MedicalServicesIcon />
                    </Avatar>
                    <Box flex={1}>
                      <Typography fontWeight={700}>Dr. {m.firstName} {m.lastName}</Typography>
                      <Chip label={m.specialite || 'N/A'} size="small" color="error" variant="outlined" sx={{ mt: 0.5 }} />
                      {m.ville && (
                        <Box display="flex" alignItems="center" gap={0.5} mt={1}>
                          <LocationOnIcon fontSize="small" color="disabled" />
                          <Typography variant="caption" color="text.secondary">{m.ville}</Typography>
                        </Box>
                      )}
                      {m.numeroRpps && <Typography variant="caption" color="text.secondary" display="block">RPPS: {m.numeroRpps}</Typography>}
                      {m.telephone && <Typography variant="caption" color="text.secondary" display="block">Tél: {m.telephone}</Typography>}
                    </Box>
                    {isAdmin && (
                      <Box display="flex" flexDirection="column">
                        <Tooltip title="Modifier"><IconButton size="small" onClick={() => handleOpen(m)}><EditIcon fontSize="small" /></IconButton></Tooltip>
                        <Tooltip title="Supprimer"><IconButton size="small" color="error" onClick={() => handleDelete(m.id)}><DeleteIcon fontSize="small" /></IconButton></Tooltip>
                      </Box>
                    )}
                  </Box>
                  {m.description && <Typography variant="body2" color="text.secondary" mt={1} sx={{ fontSize: 12 }}>{m.description}</Typography>}
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}

      <CrudModal open={openModal} onClose={() => setOpenModal(false)}
        title={editItem ? 'Modifier le médecin' : 'Ajouter un médecin'}
        onSubmit={handleSubmit} loading={saving}>
        <Box display="flex" gap={2}>
          <TextField label="Prénom" fullWidth margin="normal" required value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} />
          <TextField label="Nom" fullWidth margin="normal" required value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} />
        </Box>
        <TextField select label="Spécialité" fullWidth margin="normal" required value={form.specialite} onChange={e => setForm({ ...form, specialite: e.target.value })}>
          {SPECIALITES.map(s => <MenuItem key={s} value={s}>{s}</MenuItem>)}
        </TextField>
        <Box display="flex" gap={2}>
          <TextField label="Ville" fullWidth margin="normal" value={form.ville} onChange={e => setForm({ ...form, ville: e.target.value })} />
          <TextField label="Numéro RPPS" fullWidth margin="normal" value={form.numeroRpps} onChange={e => setForm({ ...form, numeroRpps: e.target.value })} />
        </Box>
        <Box display="flex" gap={2}>
          <TextField label="Téléphone" fullWidth margin="normal" value={form.telephone} onChange={e => setForm({ ...form, telephone: e.target.value })} />
          <TextField label="Email professionnel" fullWidth margin="normal" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        </Box>
        <TextField label="Description / Bio" fullWidth margin="normal" multiline rows={2} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
      </CrudModal>
    </Layout>
  );
}
