import React, { useState } from 'react';
import { Box, Typography, Button, Dialog, DialogTitle, DialogContent, DialogActions, TextField, Avatar, Card, CardContent } from '@mui/material';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { useRecruits } from '../../context/RecruitContext';
import { AnimatedCard, GlowButton } from '../../components/AnimatedComponents';
import { motion } from 'framer-motion';

const RecruitmentPage: React.FC = () => {
  const { recruits, addRecruit } = useRecruits();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', role: '', email: '', phone: '', avatarUrl: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addRecruit({ ...form });
    setForm({ name: '', role: '', email: '', phone: '', avatarUrl: '' });
    setOpen(false);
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
              Recruitment Portal
            </Typography>
            <Button 
              variant="contained" 
              startIcon={<PersonAddIcon />} 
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
              New Recruit
            </Button>
      </Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        {recruits.map((r) => (
          <Card key={r.id} sx={{ bgcolor: 'background.paper', boxShadow: 3, borderRadius: 3, minWidth: 260, maxWidth: 320, flex: '1 1 260px' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar src={r.avatarUrl} sx={{ width: 56, height: 56, mr: 2 }} />
                <Box>
                  <Typography variant="h6" sx={{ fontWeight: 'bold' }}>{r.name}</Typography>
                  <Typography variant="body2" color="text.secondary">{r.role}</Typography>
                </Box>
              </Box>
              <Typography variant="body2">Email: {r.email}</Typography>
              <Typography variant="body2">Phone: {r.phone}</Typography>
            </CardContent>
          </Card>
        ))}
      </Box>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogTitle>Add New Recruit</DialogTitle>
        <DialogContent>
          <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, minWidth: 300 }}>
            <TextField margin="normal" required fullWidth label="Name" name="name" value={form.name} onChange={handleChange} />
            <TextField margin="normal" required fullWidth label="Role" name="role" value={form.role} onChange={handleChange} />
            <TextField margin="normal" required fullWidth label="Email" name="email" value={form.email} onChange={handleChange} />
            <TextField margin="normal" required fullWidth label="Phone" name="phone" value={form.phone} onChange={handleChange} />
            <TextField margin="normal" fullWidth label="Avatar URL" name="avatarUrl" value={form.avatarUrl} onChange={handleChange} />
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

export default RecruitmentPage;
