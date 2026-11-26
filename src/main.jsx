// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
    
//   </StrictMode>,
// )

window.global = window;
import React from 'react';
import { createRoot } from 'react-dom/client';
import { MantineProvider } from '@mantine/core'; // ✅ Import MantineProvider
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(
  <MantineProvider withGlobalStyles withNormalizeCSS>
    <App />
  </MantineProvider>
);

