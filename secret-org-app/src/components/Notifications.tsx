import React from 'react';
import { SnackbarProvider } from 'notistack';

const Notifications: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <SnackbarProvider
    maxSnack={4}
    anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
    autoHideDuration={3500}
    style={{ zIndex: 14000 }}
    preventDuplicate
  >
    {children}
  </SnackbarProvider>
);

export default Notifications;
