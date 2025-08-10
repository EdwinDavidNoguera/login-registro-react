import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'


import { BrowserRouter as Router } from 'react-router-dom';

//Importaciones de elementos Prime React
import 'primereact/resources/themes/lara-light-blue/theme.css'; // Se puede elegir otro tema
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import 'primeflex/primeflex.css'; // Utilidades flex, grid, espaciado, etc.
import { PrimeReactProvider } from 'primereact/api';
import { ToastContainer } from 'react-toastify';

 

createRoot(document.getElementById('root')).render( //StrictMode realiza una especie de validacion, identifican eventos secundarios
  <StrictMode> 
    <PrimeReactProvider value={{ ripple: true }}>
      <Router>
        <App />
      </Router>
    </PrimeReactProvider>
  </StrictMode>
);
