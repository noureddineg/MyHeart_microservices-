import React, { useState, useEffect } from 'react';
import {
  Box, Card, CardContent, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Chip, TextField, Alert, CircularProgress,
  Typography, IconButton, Tooltip, Avatar, InputAdornment, Button,
  MenuItem
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Layout from '../components/Layout';
import PageHeader from '../components/PageHeader';
import CrudModal from '../components/CrudModal';
import { patientService } from '../services/api';
import { useAuth } from '../context/AuthContext';

const emptyForm = { firstName: '', lastName: '', email: '', phone: '', dateNaissance: '', adresse: '', groupeSanguin: '' };
const GROUPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

export default function PatientsPage() {
  const { user } = useAuth();
  const [patients, setPatients] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState('');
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
    if (!search) { setFiltered(patients); return; }
    setFiltered(patients.filter(p => `${p.firstName} ${p.lastName} ${p.email}`.toLowerCase().includes(search.toLowerCase())));
  }, [patients, search]);

  const load = async () => {
    setLoading(true);
    try {
      const r = await patientService.getAll();
      setPatients(Array.isArray(r.data) ? r.data : []);
    } catch { setError('Impossible de charger les patients'); }
    finally { setLoading(false); }
  };

  const handleOpen = (item = null) => {
    setEditItem(item);
    setForm(item ? { firstName: item.firstName || '', lastName: item.lastName || '', email: item.email || '', phone: item.phone || '', dateNaissance: item.dateNaissance || '', adresse: item.adresse || '', groupeSanguin: item.groupeSanguin || '' } : emptyForm);
    setOpenModal(true);
    setError(''); setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      if (editItem) await patientService.update(editItem.id, form);
      else await patientService.create(form);
      setSuccess(editItem ? 'Patient modifié !' : 'Patient créé !');
      setOpenModal(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur');
    } finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Supprimer ce patient ?')) return;
    try {
      await patientService.delete(id);
      setSuccess('Patient supprimé'); load();
    } catch { setError('Erreur suppression'); }
  };

  return (
    <Layout>
      <PageHeader title="Patients" subtitle={`${filtered.length} patients enregistrés`}
        onAdd={isAdmin ? () => handleOpen() : undefined} addLabel="Nouveau patient" />

      {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess('')}>{success}</Alert>}

      <Box mb={3}>
        <TextField placeholder="Rechercher par nom ou email…" size="small" value={search}
          onChange={e => setSearch(e.target.value)} sx={{ width: 340 }}
          InputProps={{ startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment> }} />
      </Box>

      <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3 }}>
        <CardContent sx={{ p: 0 }}>
          {loading ? (
            <Box display="flex" justifyContent="center" p={4}><CircularProgress /></Box>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#f8fafc' }}>
                    <TableCell><strong>Patient</strong></TableCell>
                    <TableCell><strong>Email</strong></TableCell>
                    <TableCell><strong>Téléphone</strong></TableCell>
                    <TableCell><strong>Date de naissance</strong></TableCell>
                    <TableCell><strong>Groupe sanguin</strong></TableCell>
                    <TableCell align="right"><strong>Actions</strong></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filtered.length === 0 ? (
                    <TableRow><TableCell colSpan={6} align="center" sx={{ py: 4, color: 'text.secondary' }}>Aucun patient</TableCell></TableRow>
                  ) : filtered.map(p => (
                    <TableRow key={p.id} hover>
                      <TableCell>
                        <Box display="flex" alignItems="center" gap={1.5}>
                          <Avatar sx={{ width: 32, height: 32, bgcolor: '#dbeafe', color: '#1d4ed8', fontSize: 13 }}>
                            {p.firstName?.[0]}{p.lastName?.[0]}
                          </Avatar>
                          <Typography variant="body2" fontWeight={600}>{p.firstName} {p.lastName}</Typography>
                        </Box>
                      </TableCell>
                      <TableCell>{p.email}</TableCell>
                      <TableCell>{p.phone || '—'}</TableCell>
                      <TableCell>{p.dateNaissance || '—'}</TableCell>
                      <TableCell>
                        {p.groupeSanguin ? <Chip label={p.groupeSanguin} size="small" color="error" /> : '—'}
                      </TableCell>
                      <TableCell align="right">
                        {isAdmin && (
                          <>
                            <Tooltip title="Modifier"><IconButton size="small" onClick={() => handleOpen(p)}><EditIcon fontSize="small" /></IconButton></Tooltip>
                            <Tooltip title="Supprimer"><IconButton size="small" color="error" onClick={() => handleDelete(p.id)}><DeleteIcon fontSize="small" /></IconButton></Tooltip>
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

      <CrudModal open={openModal} onClose={() => setOpenModal(false)}
        title={editItem ? 'Modifier le patient' : 'Nouveau patient'}
        onSubmit={handleSubmit} loading={saving}>
        <Box display="flex" gap={2}>
          <TextField label="Prénom" fullWidth margin="normal" required value={form.firstName} onChange={e => setForm({ ...form, firstName: e.target.value })} />
          <TextField label="Nom" fullWidth margin="normal" required value={form.lastName} onChange={e => setForm({ ...form, lastName: e.target.value })} />
        </Box>
        <TextField label="Email" type="email" fullWidth margin="normal" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
        <Box display="flex" gap={2}>
          <TextField label="Téléphone" fullWidth margin="normal" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
          <TextField label="Date de naissance" type="date" fullWidth margin="normal" InputLabelProps={{ shrink: true }} value={form.dateNaissance} onChange={e => setForm({ ...form, dateNaissance: e.target.value })} />
        </Box>
        <Box display="flex" gap={2}>
          <TextField label="Adresse" fullWidth margin="normal" value={form.adresse} onChange={e => setForm({ ...form, adresse: e.target.value })} />
          <TextField select label="Groupe sanguin" fullWidth margin="normal" value={form.groupeSanguin} onChange={e => setForm({ ...form, groupeSanguin: e.target.value })}>
            {GROUPES.map(g => <MenuItem key={g} value={g}>{g}</MenuItem>)}
          </TextField>
        </Box>
      </CrudModal>
    </Layout>
  );
}
