import React from "react";
import Navbar from "../layouts/Navbar";

//componente para pacientes
const HomePaciente = () => {
  return (
    <>
      <Navbar />
      <div className="flex flex-column min-h-screen align-items-center bg-blue-50 pt-0 px-4 pb-4">
        <div className="text-center mb-5">
          <h1 className="text-3xl font-bold text-primary mb-2">¡Bienvenido, Paciente!</h1>
          <p className="text-lg text-700 mb-4">
            Aquí puedes consultar tus citas, actualizar tus datos y ver tu historial.
          </p>
        </div>
        <div className="flex flex-column md:flex-row gap-4 w-full md:w-10 lg:w-9 xl:w-8 justify-content-center align-items-stretch">
          <div className="card shadow-3 p-4 flex-1" style={{ backgroundColor: '#e0f2fe' }}>
            <h2 className="text-xl font-semibold mb-2">Tus Próximas Citas</h2>
            <p className="text-700">(Aquí iría una lista de próximas citas del paciente)</p>
          </div>
          <div className="card shadow-3 p-4 flex-1" style={{ backgroundColor: '#d1fae5' }}>
            <h2 className="text-xl font-semibold mb-2">Tus Datos Personales</h2>
            <p className="text-700">(Aquí iría la información personal editable del paciente)</p>
          </div>
          <div className="card shadow-3 p-4 flex-1" style={{ backgroundColor: '#fef9c3' }}>
            <h2 className="text-xl font-semibold mb-2">Historial Médico</h2>
            <p className="text-700">(Aquí iría el historial médico del paciente)</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomePaciente;
