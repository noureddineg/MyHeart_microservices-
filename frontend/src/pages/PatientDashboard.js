import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { rdvService, facturationService, laboService, pharmacieService } from '../services/api';
import {
  Box, Grid, Card, CardContent, Typography, Button, Chip, Divider, Avatar
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ReceiptIcon from '@mui/icons-material/Receipt';
import ScienceIcon from '@mui/icons-material/Science';
import MedicationIcon from '@mui/icons-material/Medication';
import FolderSharedIcon from '@mui/icons-material/FolderShared';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Layout from '../components/Layout';

const StatCard = ({ title, value, icon, color, onClick }) => (
  <Card elevation={0} onClick={onClick}
    sx={{ border: '1px solid #e2e8f0', borderRadius: 3, cursor: onClick ? 'pointer' : 'default',
      '&:hover': onClick ? { borderColor: '#fca5a5', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' } : {},
      transition: 'all 0.2s' }}>
    <CardContent>
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Box>
          <Typography variant="body2" color="text.secondary">{title}</Typography>
          <Typography variant="h3" fontWeight={700} color={color} sx={{ mt: 0.5 }}>{value}</Typography>
        </Box>
        <Avatar sx={{ bgcolor: color + '22', color, width: 56, height: 56 }}>{icon}</Avatar>
      </Box>
    </CardContent>
  </Card>
);

export default function PatientDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rdvs, setRdvs] = useState([]);
  const [factures, setFactures] = useState([]);
  const [rapports, setRapports] = useState([]);
  const [ordonnances, setOrdonnances] = useState([]);

  useEffect(() => {
    if (!user?.userId) return;
    rdvService.getByPatient(user.userId).then(r => setRdvs(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    facturationService.getByPatient(user.userId).then(r => setFactures(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    laboService.getByPatient(user.userId).then(r => setRapports(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    pharmacieService.getByPatient(user.userId).then(r => setOrdonnances(Array.isArray(r.data) ? r.data : [])).catch(() => {});
  }, [user]);

  const rdvsAVenir = rdvs.filter(r => r.statut === 'PLANIFIE' || r.statut === 'CONFIRME');
  const facturesEnAttente = factures.filter(f => f.statut === 'EN_ATTENTE');

  return (
    <Layout>
      <Box mb={3}>
        <Typography variant="h5" fontWeight={700}>Bonjour, {user?.firstName} 👋</Typography>
        <Typography variant="body2" color="text.secondary">Voici un résumé de votre espace santé</Typography>
      </Box>
      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="RDV à venir" value={rdvsAVenir.length} icon={<CalendarMonthIcon />} color="#1d4ed8" onClick={() => navigate('/patient/rdv')} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Factures en attente" value={facturesEnAttente.length} icon={<ReceiptIcon />} color="#d97706" onClick={() => navigate('/patient/factures')} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Rapports labo" value={rapports.length} icon={<ScienceIcon />} color="#0891b2" onClick={() => navigate('/patient/labo')} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Ordonnances" value={ordonnances.length} icon={<MedicationIcon />} color="#16a34a" onClick={() => navigate('/patient/ordonnances')} />
        </Grid>
      </Grid>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight={700}>Prochains RDV</Typography>
                <Button size="small" endIcon={<ArrowForwardIcon />} onClick={() => navigate('/patient/rdv')} sx={{ textTransform: 'none', color: '#e53e3e' }}>Voir tout</Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              {rdvsAVenir.length === 0 ? (
                <Box textAlign="center" py={2}>
                  <CalendarMonthIcon sx={{ fontSize: 40, color: '#cbd5e1' }} />
                  <Typography color="text.secondary" variant="body2" mt={1}>Aucun rendez-vous à venir</Typography>
                  <Button size="small" variant="outlined" color="error" sx={{ mt: 1.5, borderRadius: 2 }} onClick={() => navigate('/patient/rdv')}>Prendre un RDV</Button>
                </Box>
              ) : rdvsAVenir.slice(0, 4).map(rdv => (
                <Box key={rdv.id} sx={{ mb: 1.5, p: 1.5, bgcolor: '#f8fafc', borderRadius: 2 }}>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2" fontWeight={600}>{rdv.dateRdv} — {rdv.heureDebut}</Typography>
                    <Chip label={rdv.statut} size="small" color={rdv.statut === 'CONFIRME' ? 'success' : 'info'} />
                  </Box>
                  {rdv.motif && <Typography variant="caption" color="text.secondary">{rdv.motif}</Typography>}
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3 }}>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" fontWeight={700}>Factures récentes</Typography>
                <Button size="small" endIcon={<ArrowForwardIcon />} onClick={() => navigate('/patient/factures')} sx={{ textTransform: 'none', color: '#e53e3e' }}>Voir tout</Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              {factures.length === 0 ? (
                <Box textAlign="center" py={2}><ReceiptIcon sx={{ fontSize: 40, color: '#cbd5e1' }} /><Typography color="text.secondary" variant="body2" mt={1}>Aucune facture</Typography></Box>
              ) : factures.slice(0, 4).map(f => (
                <Box key={f.id} sx={{ mb: 1.5, p: 1.5, bgcolor: '#f8fafc', borderRadius: 2 }}>
                  <Box display="flex" justifyContent="space-between">
                    <Typography variant="body2" fontWeight={600}>Facture #{f.id}</Typography>
                    <Chip label={f.statut} size="small" color={f.statut === 'PAYEE' ? 'success' : 'warning'} />
                  </Box>
                  <Typography variant="caption" color="text.secondary">{f.montantTotal} MAD</Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12}>
          <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight={700} mb={2}>Accès rapide</Typography>
              <Box display="flex" gap={2} flexWrap="wrap">
                <Button variant="outlined" startIcon={<FolderSharedIcon />} sx={{ borderRadius: 2, textTransform: 'none' }} onClick={() => navigate('/patient/dossier')}>Mon Dossier</Button>
                <Button variant="outlined" startIcon={<ScienceIcon />} sx={{ borderRadius: 2, textTransform: 'none' }} onClick={() => navigate('/patient/labo')}>Mes Analyses</Button>
                <Button variant="outlined" startIcon={<MedicationIcon />} sx={{ borderRadius: 2, textTransform: 'none' }} onClick={() => navigate('/patient/ordonnances')}>Ordonnances</Button>
                <Button variant="contained" color="error" startIcon={<CalendarMonthIcon />} sx={{ borderRadius: 2, textTransform: 'none' }} onClick={() => navigate('/patient/rdv')}>Prendre un RDV</Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Layout>
  );
}
