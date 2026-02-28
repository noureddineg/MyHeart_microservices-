import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

export default function PageHeader({ title, subtitle, onAdd, addLabel = 'Ajouter' }) {
  return (
    <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
      <Box>
        <Typography variant="h5" fontWeight={700} color="text.primary">{title}</Typography>
        {subtitle && <Typography variant="body2" color="text.secondary" mt={0.5}>{subtitle}</Typography>}
      </Box>
      {onAdd && (
        <Button variant="contained" color="error" startIcon={<AddIcon />}
          onClick={onAdd} sx={{ borderRadius: 2, textTransform: 'none', fontWeight: 600 }}>
          {addLabel}
        </Button>
      )}
    </Box>
  );
}
