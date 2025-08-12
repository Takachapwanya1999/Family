import React from 'react';
import ReactDOM from 'react-dom/client'; 
import App from './App';
import { AuthProvider } from './context/AuthContext';
import { RecruitProvider } from './context/RecruitContext';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';

const darkTheme = createTheme({
  palette: { 
    mode: 'dark',
    primary: {
      main: '#00e5ff', 
      light: '#62efff',
      dark: '#00b2cc',
      contrastText: '#000000', 
    },
    secondary: {
      main: '#ff3d71', 
      light: '#ff6fa1',
      dark: '#c60055',
      contrastText: '#ffffff',
    },
    background: {
      default: 'linear-gradient(135deg, #0a0e27 0%, #1a1a2e 50%, #16213e 100%)',
      paper: 'rgba(26, 26, 46, 0.95)',
    },
    text: {
      primary: '#ffffff',
      secondary: 'rgba(255, 255, 255, 0.7)',
    },
    error: {
      main: '#ff1744',
    },
    warning: {
      main: '#ffb300',
    },
    success: {
      main: '#00e676',
    },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontWeight: 800,
      fontSize: '3.5rem',
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2.5rem',
      letterSpacing: '-0.01em',
    },
    h3: {
      fontWeight: 600,
      fontSize: '2rem',
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
    },
    button: {
      fontWeight: 600,
      textTransform: 'none',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '12px 24px',
          boxShadow: '0 4px 20px rgba(0, 229, 255, 0.3)',
          '&:hover': {
            boxShadow: '0 6px 30px rgba(0, 229, 255, 0.4)',
            transform: 'translateY(-2px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'linear-gradient(145deg, rgba(26, 26, 46, 0.95), rgba(22, 33, 62, 0.95))',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(0, 229, 255, 0.1)',
        },
      },
    },
  },
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <AuthProvider>
        <RecruitProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </RecruitProvider>
      </AuthProvider>
    </ThemeProvider>
  </React.StrictMode>
);
// ...existing code...