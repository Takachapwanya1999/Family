import React, { useState } from 'react';
import { Box, Typography, Paper } from '@mui/material';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { AnimatedCard } from '../../components/AnimatedComponents';
import { motion } from 'framer-motion';

interface Threat {
  id: string;
  title: string;
  location: [number, number];
  severity: 'Low' | 'Medium' | 'High';
}

const initialThreats: Threat[] = [
  { id: '1', title: 'Suspicious Activity', location: [51.505, -0.09], severity: 'Medium' },
  { id: '2', title: 'Data Breach', location: [51.51, -0.1], severity: 'High' },
];

const ThreatsPage: React.FC = () => {
  const [threats] = useState<Threat[]>(initialThreats);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Box>
        <AnimatedCard direction="down">
          <Typography variant="h4" sx={{ 
            fontWeight: 900, 
            background: 'linear-gradient(45deg, #00e5ff 30%, #ff3d71 90%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            mb: 3 
          }}>
            Threat Matrix
          </Typography>
      <Box sx={{ height: 400, borderRadius: 3, overflow: 'hidden', boxShadow: 3, mb: 3 }}>
        <MapContainer center={[51.505, -0.09]} zoom={13} style={{ height: '100%', width: '100%' }}>
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="&copy; OpenStreetMap contributors"
          />
          {threats.map(t => (
            <Marker key={t.id} position={t.location}>
              <Popup>
                <Typography fontWeight="bold">{t.title}</Typography>
                <Typography fontSize={13}>Severity: {t.severity}</Typography>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </Box>
      <Box>
        {threats.map(t => (
          <Paper key={t.id} sx={{ p: 2, mb: 2, bgcolor: 'background.paper', borderLeft: `6px solid ${t.severity === 'High' ? '#ff4081' : t.severity === 'Medium' ? '#00bcd4' : '#ffc107'}` }}>
            <Typography fontWeight="bold">{t.title}</Typography>
            <Typography fontSize={13}>Severity: {t.severity}</Typography>
            <Typography fontSize={13}>Location: {t.location[0]}, {t.location[1]}</Typography>
          </Paper>
        ))}
      </Box>
        </AnimatedCard>
      </Box>
    </motion.div>
  );
};

export default ThreatsPage;
