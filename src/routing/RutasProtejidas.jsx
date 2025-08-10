import React from "react";
import { Navigate } from "react-router-dom";

/**
 * Componente para proteger rutas según autenticación y rol único.
 * @param {JSX.Element} children - Componente hijo a renderizar si cumple.
 * @param {string} requiredRole - Rol necesario para acceder (ej: 'paciente', 'admin', 'odontologo').
 */
const RutasProtejidas = ({ children, requiredRole }) => {
  // Recuperar el token y el rol del localStorage
  const token = localStorage.getItem("token");
  const rol = localStorage.getItem("rol"); // Solo un rol, string simple

  // Si no hay token → no autenticado → redirigir al login
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  // Si hay rol requerido y el rol guardado no coincide → acceso denegado
  if (requiredRole && rol !== requiredRole) {
    return <Navigate to="/no-autorizado" replace />;
  }

  // Usuario autenticado y con el rol correcto → renderizar el hijo
  return children;
};

export default RutasProtejidas;
