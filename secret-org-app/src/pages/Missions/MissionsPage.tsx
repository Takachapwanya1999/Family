import React, { useState } from 'react';
import { Box, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Paper, Chip, Stack } from '@mui/material';
import AddTaskIcon from '@mui/icons-material/AddTask';
import { AnimatedCard } from '../../components/AnimatedComponents';
import { motion } from 'framer-motion';

interface Mission {
  id: string;
  title: string;
  status: 'Pending' | 'Active' | 'Completed';
  assignedTo: string;
}

const MissionsPage: React.FC = () => {
  const [missions, setMissions] = useState<Mission[]>([]);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ title: '', assignedTo: '', status: 'Pending' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setMissions(prev => [
      ...prev,
      { ...form, id: Date.now().toString() } as Mission
    ]);
    setForm({ title: '', assignedTo: '', status: 'Pending' });
    setOpen(false);
  };

  const updateStatus = (id: string, status: Mission['status']) => {
    setMissions(prev => prev.map(m => m.id === id ? { ...m, status } : m));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Box>
        <AnimatedCard direction="down">
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
            <Typography variant="h4" sx={{ 
              fontWeight: 900, 
              background: 'linear-gradient(45deg, #00e5ff 30%, #ff3d71 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              flexGrow: 1 
            }}>
              Mission Control
            </Typography>
            <Button 
              variant="contained" 
              startIcon={<AddTaskIcon />} 
              onClick={() => setOpen(true)} 
              sx={{ 
                background: 'linear-gradient(45deg, #00e5ff 30%, #0091ea 90%)',
                color: '#000',
                fontWeight: 'bold',
                fontSize: 16,
                borderRadius: 3,
                boxShadow: '0 4px 20px rgba(0, 229, 255, 0.4)',
                '&:hover': {
                  boxShadow: '0 6px 25px rgba(0, 229, 255, 0.6)',
                  transform: 'translateY(-2px)',
                }
              }}
            >
              New Mission
            </Button>
      </Box>
      <Stack spacing={2}>
        {missions.map(m => (
          <Paper key={m.id} sx={{ p: 2, bgcolor: 'background.paper', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box>
              <Typography variant="h6" fontWeight="bold">{m.title}</Typography>
              <Typography fontSize={14} color="text.secondary">Assigned to: {m.assignedTo}</Typography>
            </Box>
            <Chip label={m.status} color={m.status === 'Completed' ? 'success' : m.status === 'Active' ? 'primary' : 'warning'} sx={{ fontWeight: 'bold', fontSize: 15 }} />
            <Box>
              {m.status !== 'Completed' && (
                <Button size="small" color="success" onClick={() => updateStatus(m.id, 'Completed')}>Mark Complete</Button>
              )}
              {m.status === 'Pending' && (
                <Button size="small" color="primary" onClick={() => updateStatus(m.id, 'Active')}>Start</Button>
              )}
            </Box>
          </Paper>
        ))}
      </Stack>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add New Mission</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, minWidth: 300 }}>
            <TextField margin="normal" required fullWidth label="Title" name="title" value={form.title} onChange={handleChange} />
            <TextField margin="normal" required fullWidth label="Assigned To" name="assignedTo" value={form.assignedTo} onChange={handleChange} />
            <DialogActions>
              <Button onClick={() => setOpen(false)} color="secondary">Cancel</Button>
              <Button type="submit" variant="contained" color="primary">Add</Button>
            </DialogActions>
          </Box>
        </DialogContent>
      </Dialog>
        </AnimatedCard>
      </Box>
    </motion.div>
  );
};

export default MissionsPage;
