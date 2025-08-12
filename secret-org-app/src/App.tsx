import * as React from 'react';
import './App.css';
import { useEffect } from 'react';
import { AppBar, Box, CssBaseline, Divider, Drawer, IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Toolbar, Typography, Button } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import GroupIcon from '@mui/icons-material/Group';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import SecurityIcon from '@mui/icons-material/Security';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import InfoIcon from '@mui/icons-material/Info';
import DashboardIcon from '@mui/icons-material/Dashboard';
import { Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';
import Login from './pages/Login';
import FamilyTreeTree from './pages/FamilyTree/FamilyTreeTree';
import RecruitmentPage from './pages/Recruitment/RecruitmentPage';
import MissionsPage from './pages/Missions/MissionsPage';
import ThreatsPage from './pages/Threats/ThreatsPage';
import Dashboard from './pages/Dashboard/Dashboard';
import Notifications from './components/Notifications';
import { FloatingParticles } from './components/AnimatedComponents';
import { CobwebCorners } from './components/CobwebAnimation';

const drawerWidth = 220;
const navItems = [
  { text: 'Command Center', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Family Tree', icon: <GroupIcon />, path: '/family' },
  { text: 'Recruitment', icon: <PersonAddIcon />, path: '/recruitment' },
  { text: 'Missions', icon: <InfoIcon />, path: '/missions' },
  { text: 'Threats', icon: <SecurityIcon />, path: '/threats' },
  { text: 'Admin', icon: <AdminPanelSettingsIcon />, path: '/admin' },
];

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

function App() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6" noWrap component="div" sx={{ fontWeight: 'bold', color: 'primary.main' }}>
          Shadowlock
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {navItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton selected={location.pathname === item.path} onClick={() => { navigate(item.path); setMobileOpen(false); }}>
              <ListItemIcon sx={{ color: 'primary.main' }}>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
      <Divider />
      {user && (
        <Box sx={{ p: 2, textAlign: 'center' }}>
          <Typography variant="body2" sx={{ color: 'text.secondary' }}>Logged in as <b>{user.username}</b></Typography>
          <Button variant="outlined" color="secondary" size="small" sx={{ mt: 1 }} onClick={logout}>Logout</Button>
        </Box>
      )}
    </div>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', background: 'linear-gradient(135deg, #0a0e27 0%, #1a1a2e 50%, #16213e 100%)' }}>
      <FloatingParticles />
      <CobwebCorners />
      <CssBaseline />
      <AppBar position="fixed" elevation={0} sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        background: 'rgba(26, 26, 46, 0.8)',
        backdropFilter: 'blur(20px)',
        boxShadow: '0 8px 32px 0 rgba(0, 229, 255, 0.15)',
        borderBottom: '1px solid rgba(0, 229, 255, 0.2)'
      }}>
        <Toolbar>
          <IconButton color="inherit" aria-label="open drawer" edge="start" onClick={handleDrawerToggle} sx={{ mr: 2, display: { sm: 'none' } }}>
            <MenuIcon />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ 
              width: 40, 
              height: 40, 
              borderRadius: '50%', 
              background: 'linear-gradient(135deg, #00e5ff 40%, #ff3d71 100%)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              boxShadow: '0 4px 20px rgba(0, 229, 255, 0.4)' 
            }}>
              <Typography variant="h5" sx={{ color: '#000', fontWeight: 900, fontFamily: 'monospace' }}>S</Typography>
            </Box>
            <Typography variant="h5" noWrap component="div" sx={{ 
              fontWeight: 900, 
              letterSpacing: 4, 
              background: 'linear-gradient(45deg, #00e5ff 30%, #ff3d71 90%)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontFamily: 'monospace' 
            }}>
              SHADOWLOCK
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>
      <Box component="nav" sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }} aria-label="mailbox folders">
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              background: 'rgba(10, 14, 39, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRight: '1px solid rgba(0, 229, 255, 0.2)',
              boxShadow: '8px 0 32px rgba(0, 229, 255, 0.1)'
            }
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: drawerWidth,
              background: 'rgba(10, 14, 39, 0.95)',
              backdropFilter: 'blur(20px)',
              borderRight: '1px solid rgba(0, 229, 255, 0.2)',
              boxShadow: '8px 0 32px rgba(0, 229, 255, 0.1)'
            }
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          background: 'linear-gradient(135deg, #181a20 0%, #23272f 60%, #00bcd4 200%)',
          color: 'text.primary',
          minHeight: '100vh',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Animated background effect */}
        <Box sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
          background: 'radial-gradient(circle at 80% 20%, rgba(0,188,212,0.08) 0, transparent 60%), radial-gradient(circle at 20% 80%, rgba(255,64,129,0.07) 0, transparent 60%)',
          animation: 'fadeinbg 2s',
        }} />
        <Toolbar />
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Notifications>
            <Routes>
              <Route path="/login" element={<Login />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/family" element={<ProtectedRoute><FamilyTreeTree /></ProtectedRoute>} />
              <Route path="/recruitment" element={<ProtectedRoute><RecruitmentPage /></ProtectedRoute>} />
              <Route path="/missions" element={<ProtectedRoute><MissionsPage /></ProtectedRoute>} />
              <Route path="/threats" element={<ProtectedRoute><ThreatsPage /></ProtectedRoute>} />
              <Route path="/admin" element={<ProtectedRoute><Box p={3}><Typography variant="h4">Admin Dashboard</Typography><Typography>Audit logs, user management, and more.</Typography></Box></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/dashboard" />} />
            </Routes>
          </Notifications>
        </Box>
      </Box>
    </Box>
  );
}

export default App;
