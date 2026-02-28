import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Container, Box, Paper, TextField, Button, Typography,
  Alert, CircularProgress, MenuItem, Grid
} from '@mui/material';

const RegisterPage = () => {
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', password: '', role: 'PATIENT'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const user = await register(form);
      if (user.role === 'MEDECIN') navigate('/medecin/dashboard');
      else navigate('/patient/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'inscription');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 6, mb: 4 }}>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
          <Typography variant="h5" gutterBottom align="center" fontWeight="bold">
            Créer un compte MyHeart
          </Typography>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <Box component="form" onSubmit={handleSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField label="Prénom" name="firstName" fullWidth required
                  value={form.firstName} onChange={handleChange} />
              </Grid>
              <Grid item xs={6}>
                <TextField label="Nom" name="lastName" fullWidth required
                  value={form.lastName} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Email" name="email" type="email" fullWidth required
                  value={form.email} onChange={handleChange} />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Mot de passe" name="password" type="password" fullWidth required
                  value={form.password} onChange={handleChange}
                  helperText="Au moins 8 caractères" />
              </Grid>
              <Grid item xs={12}>
                <TextField label="Rôle" name="role" select fullWidth required
                  value={form.role} onChange={handleChange}>
                  <MenuItem value="PATIENT">Patient</MenuItem>
                  <MenuItem value="MEDECIN">Médecin</MenuItem>
                </TextField>
              </Grid>
            </Grid>
            <Button type="submit" fullWidth variant="contained" color="error"
              size="large" disabled={loading} sx={{ mt: 3, mb: 2, borderRadius: 2 }}>
              {loading ? <CircularProgress size={24} color="inherit" /> : "S'inscrire"}
            </Button>
            <Box textAlign="center">
              <Typography variant="body2">
                Déjà un compte ? <Link to="/login" style={{ color: '#d32f2f' }}>Se connecter</Link>
              </Typography>
            </Box>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default RegisterPage;
