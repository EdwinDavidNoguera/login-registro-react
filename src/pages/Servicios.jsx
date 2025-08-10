import React from "react";
import Navbar from "../layouts/Navbar";

//Guia de servicios estaticos, se pueden maperar con maper desde la db
const Servicios = () => {
  return (
    <>
      <Navbar />
      <div className="flex flex-column min-h-screen align-items-center justify-content-start bg-blue-50 py-6 px-4">
        <div className="text-center mb-6">
          <h1 className="text-4xl font-bold text-primary mb-2">Nuestros Servicios</h1>
          <p className="text-lg text-700 mb-4">Atención odontológica integral, moderna y personalizada para toda la familia.</p>
        </div>
        <div className="flex flex-column gap-4 w-full md:w-10 lg:w-9 xl:w-8">
          <div className="flex flex-column md:flex-row gap-4">
            <div className="card shadow-3 p-4 flex flex-column align-items-center" style={{background:'#e0f2fe'}}>
              <i className="pi pi-user-md text-4xl text-primary mb-3"></i>
              <h2 className="text-xl font-bold mb-2">Odontología General</h2>
              <p className="text-700 mb-0">Revisiones, limpiezas, diagnósticos y tratamientos básicos.</p>
            </div>
            <div className="card shadow-3 p-4 flex flex-column align-items-center" style={{background:'#dbeafe'}}>
              <i className="pi pi-sliders-h text-4xl text-primary mb-3"></i>
              <h2 className="text-xl font-bold mb-2">Ortodoncia</h2>
              <p className="text-700 mb-0">Brackets, alineadores y corrección de la posición dental.</p>
            </div>
            <div className="card shadow-3 p-4 flex flex-column align-items-center" style={{background:'#fef9c3'}}>
              <i className="pi pi-star text-4xl text-primary mb-3"></i>
              <h2 className="text-xl font-bold mb-2">Blanqueamiento</h2>
              <p className="text-700 mb-0">Tratamientos modernos para una sonrisa más blanca y brillante.</p>
            </div>
          </div>
          <div className="flex flex-column md:flex-row gap-4">
            <div className="card shadow-3 p-4 flex flex-column align-items-center" style={{background:'#f1f5f9'}}>
              <i className="pi pi-wrench text-4xl text-primary mb-3"></i>
              <h2 className="text-xl font-bold mb-2">Implantes Dentales</h2>
              <p className="text-700 mb-0">Recupera la funcionalidad y estética de tu sonrisa.</p>
            </div>
            <div className="card shadow-3 p-4 flex flex-column align-items-center" style={{background:'#f0fdf4'}}>
              <i className="pi pi-heart text-4xl text-primary mb-3"></i>
              <h2 className="text-xl font-bold mb-2">Prevención</h2>
              <p className="text-700 mb-0">Limpiezas, sellantes y educación en salud oral.</p>
            </div>
            <div className="card shadow-3 p-4 flex flex-column align-items-center" style={{background:'#fee2e2'}}>
              <i className="pi pi-exclamation-triangle text-4xl text-primary mb-3"></i>
              <h2 className="text-xl font-bold mb-2">Urgencias</h2>
              <p className="text-700 mb-0">Atención rápida y eficaz para emergencias odontológicas.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Servicios;
