import React from "react";
import Navbar from "../layouts/Navbar";

//interfax para redireccionar a los usuarios no autoriszados 
const NoAutorizado = () => {
  return (
    <>
      <Navbar />
      <div className="flex flex-column align-items-center min-h-screen bg-blue-50">
        <div className="card shadow-3 p-6 text-center" style={{ maxWidth: 600 }}>
          <i className="pi pi-ban text-6xl text-red-500 mb-4"></i>
          <h1 className="text-3xl font-bold mb-2 text-red-600">Acceso Denegado</h1>
          <p className="text-lg text-700 mb-3">No tienes permisos para acceder a esta página.</p>
          <a href="/login" className="p-button p-button-secondary mt-3" style={{ color: '#000', fontWeight: 'bold', backgroundColor: '#f0f0f0' }}>Volver al login</a>
        </div>
      </div>
    </>
  );
};

export default NoAutorizado;
