import React, { useState } from 'react';
import { Box, Typography, TextField, Dialog, DialogTitle, DialogContent, Avatar, IconButton, Tooltip, Paper } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import InfoIcon from '@mui/icons-material/Info';
import { useRecruits } from '../../context/RecruitContext';
import Tree, { RawNodeDatum } from 'react-d3-tree';
import { AnimatedCard } from '../../components/AnimatedComponents';
import { motion } from 'framer-motion';

const containerStyles = {
  width: '100%',
  height: '60vh',
  background: 'rgba(24,26,32,0.7)',
  borderRadius: 16,
  boxShadow: '0 8px 32px 0 rgba(0,188,212,0.10)',
  marginTop: 24,
  position: 'relative',
};

const FamilyTreeTree: React.FC = () => {
  const { recruits } = useRecruits();
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any>(null);

  // Build a simple tree: first recruit is root, others are children
  interface RecruitNodeDatum extends RawNodeDatum {
    recruit?: any;
    children?: RecruitNodeDatum[];
  }
  const root: RecruitNodeDatum | null = recruits.length > 0 ? {
    name: recruits[0].name,
    attributes: { role: recruits[0].role },
    children: recruits.slice(1).map(r => ({
      name: r.name,
      attributes: { role: r.role },
      recruit: r
    })),
    recruit: recruits[0]
  } : null;

  // Search recruits
  const filtered = recruits.filter(r => r.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Box>
        <AnimatedCard direction="down">
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
            <Typography variant="h4" sx={{ 
              fontWeight: 900, 
              background: 'linear-gradient(45deg, #00e5ff 30%, #ff3d71 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              flexGrow: 1 
            }}>
              Organization Tree
            </Typography>
            <TextField
              size="small"
              variant="outlined"
          placeholder="Search recruits..."
          value={search}
          onChange={e => setSearch(e.target.value)}
          InputProps={{
            startAdornment: <SearchIcon sx={{ mr: 1 }} />,
            sx: { bgcolor: 'background.paper', borderRadius: 2 }
          }}
        />
      </Box>
      {root ? (
        <Box sx={containerStyles}>
          <Tree
            data={root}
            orientation="vertical"
            translate={{ x: 400, y: 80 }}
            zoomable
            collapsible={false}
            pathFunc="elbow"
            renderCustomNodeElement={({ nodeDatum }) => {
              const recruitNode = nodeDatum as any;
              return (
                <g>
                  <circle r={28} fill="#00bcd4" />
                  <text fill="#fff" x={0} y={-36} textAnchor="middle" fontWeight="bold" fontSize={14}>{nodeDatum.name}</text>
                  <text fill="#fff" x={0} y={44} textAnchor="middle" fontSize={12}>{nodeDatum.attributes?.role}</text>
                  <foreignObject x={-16} y={-16} width={32} height={32}>
                    <Tooltip title="View Profile">
                      <IconButton size="small" onClick={() => setSelected(recruitNode.recruit)}>
                        <InfoIcon sx={{ color: '#fff' }} />
                      </IconButton>
                    </Tooltip>
                  </foreignObject>
                </g>
              );
            }}
          />
        </Box>
      ) : (
        <Paper sx={{ p: 4, textAlign: 'center', color: 'text.secondary', mt: 4 }}>
          <Typography>No recruits in the family tree yet.</Typography>
        </Paper>
      )}
      {/* Profile popup */}
      <Dialog open={!!selected} onClose={() => setSelected(null)}>
        <DialogTitle>Recruit Profile</DialogTitle>
        <DialogContent>
          {selected && (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', p: 2 }}>
              <Avatar src={selected.avatarUrl} sx={{ width: 72, height: 72, mb: 2 }} />
              <Typography variant="h6">{selected.name}</Typography>
              <Typography color="text.secondary">{selected.role}</Typography>
              <Typography>Email: {selected.email}</Typography>
              <Typography>Phone: {selected.phone}</Typography>
            </Box>
          )}
        </DialogContent>
      </Dialog>
      {/* Search results */}
      {search && (
        <Box sx={{ mt: 3 }}>
          <Typography variant="subtitle1" sx={{ color: 'primary.main', mb: 1 }}>Search Results</Typography>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            {filtered.map(r => (
              <Paper key={r.id} sx={{ p: 2, minWidth: 200, bgcolor: 'background.paper', cursor: 'pointer' }} onClick={() => setSelected(r)}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar src={r.avatarUrl} />
                  <Box>
                    <Typography fontWeight="bold">{r.name}</Typography>
                    <Typography fontSize={13} color="text.secondary">{r.role}</Typography>
                  </Box>
                </Box>
              </Paper>
            ))}
          </Box>
        </Box>
      )}
        </AnimatedCard>
      </Box>
    </motion.div>
  );
};

export default FamilyTreeTree;
