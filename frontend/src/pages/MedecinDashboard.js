import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { rdvService, medecinService } from '../services/api';
import {
  Box, Grid, Card, CardContent, Typography, Button, Chip, Divider, Avatar,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow
} from '@mui/material';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import PeopleIcon from '@mui/icons-material/People';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ScheduleIcon from '@mui/icons-material/Schedule';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Layout from '../components/Layout';

const StatCard = ({ title, value, icon, color, onClick }) => (
  <Card elevation={0} onClick={onClick}
    sx={{ border: '1px solid #e2e8f0', borderRadius: 3, cursor: onClick ? 'pointer' : 'default',
      '&:hover': onClick ? { borderColor: '#fca5a5', boxShadow: '0 4px 16px rgba(0,0,0,0.08)' } : {}, transition: 'all 0.2s' }}>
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

const statutColor = { PLANIFIE: 'info', CONFIRME: 'success', ANNULE: 'error', TERMINE: 'default' };

export default function MedecinDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [rdvs, setRdvs] = useState([]);
  const [medecinInfo, setMedecinInfo] = useState(null);

  useEffect(() => {
    if (!user?.userId) return;
    medecinService.getByUserId(user.userId).then(r => {
      setMedecinInfo(r.data);
      return rdvService.getByMedecin(r.data.id);
    }).then(r => setRdvs(Array.isArray(r.data) ? r.data : [])).catch(() => {
      rdvService.getByMedecin(user.userId).then(r => setRdvs(Array.isArray(r.data) ? r.data : [])).catch(() => {});
    });
  }, [user]);

  const today = new Date().toISOString().split('T')[0];
  const rdvAujourdhui = rdvs.filter(r => r.dateRdv === today);
  const rdvPlanifies = rdvs.filter(r => r.statut === 'PLANIFIE' || r.statut === 'CONFIRME');
  const patientsUniques = new Set(rdvs.map(r => r.patientId)).size;

  const handleStatut = async (id, statut) => {
    try { await rdvService.updateStatut(id, { statut }); setRdvs(prev => prev.map(r => r.id === id ? { ...r, statut } : r)); }
    catch {}
  };

  return (
    <Layout>
      <Box mb={3}>
        <Typography variant="h5" fontWeight={700}>Bonjour, Dr. {user?.firstName} 👨‍⚕️</Typography>
        {medecinInfo?.specialite && <Typography variant="body2" color="text.secondary">{medecinInfo.specialite} — {medecinInfo.ville || ''}</Typography>}
      </Box>
      <Grid container spacing={2} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="RDV aujourd'hui" value={rdvAujourdhui.length} icon={<CalendarMonthIcon />} color="#1d4ed8" onClick={() => navigate('/medecin/rdv')} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="RDV planifiés" value={rdvPlanifies.length} icon={<ScheduleIcon />} color="#d97706" onClick={() => navigate('/medecin/rdv')} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Patients suivis" value={patientsUniques} icon={<PeopleIcon />} color="#16a34a" onClick={() => navigate('/medecin/patients')} />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="Terminés ce mois" value={rdvs.filter(r => r.statut === 'TERMINE').length} icon={<CheckCircleIcon />} color="#7c3aed" />
        </Grid>
      </Grid>

      <Card elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 3 }}>
        <CardContent>
          <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
            <Typography variant="h6" fontWeight={700}>RDV du jour & à venir</Typography>
            <Button size="small" endIcon={<ArrowForwardIcon />} onClick={() => navigate('/medecin/rdv')} sx={{ textTransform: 'none', color: '#e53e3e' }}>Voir tout</Button>
          </Box>
          <Divider sx={{ mb: 2 }} />
          <TableContainer>
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: '#f8fafc' }}>
                  <TableCell><strong>Date</strong></TableCell>
                  <TableCell><strong>Heure</strong></TableCell>
                  <TableCell><strong>Patient</strong></TableCell>
                  <TableCell><strong>Motif</strong></TableCell>
                  <TableCell><strong>Statut</strong></TableCell>
                  <TableCell><strong>Actions</strong></TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rdvPlanifies.length === 0 ? (
                  <TableRow><TableCell colSpan={6} align="center" sx={{ py: 3, color: 'text.secondary' }}>Aucun rendez-vous planifié</TableCell></TableRow>
                ) : rdvPlanifies.slice(0, 6).map(rdv => (
                  <TableRow key={rdv.id} hover>
                    <TableCell>{rdv.dateRdv}</TableCell>
                    <TableCell>{rdv.heureDebut}</TableCell>
                    <TableCell>Patient #{rdv.patientId}</TableCell>
                    <TableCell>{rdv.motif || '—'}</TableCell>
                    <TableCell><Chip label={rdv.statut} color={statutColor[rdv.statut] || 'default'} size="small" /></TableCell>
                    <TableCell>
                      {rdv.statut === 'PLANIFIE' && <Button size="small" color="success" onClick={() => handleStatut(rdv.id, 'CONFIRME')}>Confirmer</Button>}
                      {rdv.statut === 'CONFIRME' && <Button size="small" onClick={() => handleStatut(rdv.id, 'TERMINE')}>Terminer</Button>}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Layout>
  );
}
