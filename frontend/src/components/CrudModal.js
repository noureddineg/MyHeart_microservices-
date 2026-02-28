import React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  Button, IconButton, Typography, Box, CircularProgress
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export default function CrudModal({ open, onClose, title, onSubmit, loading, children, submitLabel = 'Enregistrer' }) {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth
      PaperProps={{ sx: { borderRadius: 3 } }}>
      <DialogTitle sx={{ m: 0, p: 2, borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6" fontWeight={600}>{title}</Typography>
        <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
      </DialogTitle>
      <Box component="form" onSubmit={onSubmit}>
        <DialogContent sx={{ pt: 3 }}>{children}</DialogContent>
        <DialogActions sx={{ p: 2, borderTop: '1px solid #e2e8f0', gap: 1 }}>
          <Button onClick={onClose} variant="outlined" sx={{ borderRadius: 2 }}>Annuler</Button>
          <Button type="submit" variant="contained" color="error" sx={{ borderRadius: 2 }} disabled={loading}>
            {loading ? <CircularProgress size={20} color="inherit" /> : submitLabel}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
}
