import React from 'react';
import Navbar from '../layouts/Navbar';

//componente odontologo
const HomeOdontologo = () => {
  return (
    <>
      <Navbar />
      <div className="flex flex-column min-h-screen align-items-center bg-blue-50 pt-0 px-4 pb-4">
        <div className="text-center mb-5">
          <h1 className="text-3xl font-bold text-primary mb-2">¡Bienvenido, Odontólogo!</h1>
          <p className="text-lg">Aquí podrás gestionar tus citas, pacientes y más funcionalidades específicas del rol de odontólogo.</p>
        </div>
      </div>
    </>
  );
};

export default HomeOdontologo;
