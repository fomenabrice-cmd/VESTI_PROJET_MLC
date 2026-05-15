import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { RootProvider } from './app/providers/RootProvider';
import AppRouter from './app/router/AppRouter';

export default function App() {
  return (
    <RootProvider>
      <Router>
        <AppRouter />
      </Router>
    </RootProvider>
  );
}
