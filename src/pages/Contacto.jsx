import React from "react";
import Navbar from "../layouts/Navbar";

//Funcion para crear el componente Contacto
const Contacto = () => {
  return (
    <>
      <Navbar />
      <div className="flex flex-column min-h-screen align-items-center justify-content-start bg-blue-50 py-6 px-4">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-primary mb-2">Contáctanos</h1>
          <p className="text-lg text-700 mb-4">¿Tienes preguntas o deseas agendar una cita? ¡Estamos para ayudarte!</p>
        </div>
        <div className="flex flex-column md:flex-row gap-4 w-full md:w-10 lg:w-9 xl:w-8 justify-content-center">
          <div className="card shadow-3 p-6 flex flex-column align-items-center" style={{background:'#e0f2fe', minWidth:'280px', maxWidth:'420px', width:'100%'}}>
            <i className="pi pi-phone text-6xl text-primary mb-4"></i>
            <h2 className="text-2xl font-bold mb-3">Teléfono</h2>
            <p className="text-700 mb-1">+57 300 123 4567</p>
            <span className="text-600">Lunes a Sábado: 8am - 6pm</span>
          </div>
          <div className="card shadow-3 p-6 flex flex-column align-items-center" style={{background:'#fef9c3', minWidth:'280px', maxWidth:'420px', width:'100%'}}>
            <i className="pi pi-envelope text-6xl text-primary mb-4"></i>
            <h2 className="text-2xl font-bold mb-3">Correo</h2>
            <p className="text-700 mb-1">info@dentalplus.com</p>
            <span className="text-600">¡Escríbenos para agendar tu cita!</span>
          </div>
          <div className="card shadow-3 p-6 flex flex-column align-items-center" style={{background:'#f0fdf4', minWidth:'280px', maxWidth:'420px', width:'100%'}}>
            <i className="pi pi-map-marker text-6xl text-primary mb-4"></i>
            <h2 className="text-2xl font-bold mb-3">Dirección</h2>
            <p className="text-700 mb-1">Cra 10 # 20-30, Bogotá</p>
            <span className="text-600">Zona Centro, cerca a Transmilenio</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contacto;
