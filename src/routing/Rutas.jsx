import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../layouts/Login";
import HomeAdmin from "../pages/HomeAdmin";
import HomeOdontologo from "../pages/HomeOdontologo";
import HomePaciente from "../pages/HomePaciente";
import Servicios from "../pages/Servicios";
import Contacto from "../pages/Contacto";
import NoAutorizado from "../pages/NoAutorizado";
import RutasProtejidas from "./RutasProtejidas";
import RegistroPaciente from "../pages/RegistroPacientes";


const Rutas = () => {
  return (
            <Routes>
                {/*Rutas de la aplicacion */}
            
                <Route path="/" element={<Home/>} />
                <Route path="/login" element={<Login/>} />
                <Route path="/registro" element ={<RegistroPaciente/>}/>
                <Route path="/admin" element={
                  <RutasProtejidas requiredRole="admin">
                    <HomeAdmin />
                  </RutasProtejidas>
                } />
                <Route path="/paciente" element={
                  <RutasProtejidas requiredRole="paciente">
                    <HomePaciente />
                  </RutasProtejidas>
                } />
                <Route path="/odontologo" element={
                  <RutasProtejidas requiredRole="odontologo">
                    <HomeOdontologo />
                  </RutasProtejidas>
                } />
                <Route path="/servicios" element={<Servicios/>} />
                <Route path="/contacto" element={<Contacto/>} />
                <Route path="/no-autorizado" element={<NoAutorizado/>} />
              
                {/*Rutas de error */}

            </Routes>
      
  );
} 
export default Rutas;