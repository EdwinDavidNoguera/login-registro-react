import React, { useEffect, useState } from 'react';
import Navbar from '../layouts/Navbar';
import { obtenerPacientes } from '../api/pacienteApi';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import 'primereact/resources/themes/lara-light-blue/theme.css'; // O tu tema preferido
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';


/**
 * Componente para renderizar cuando se loguea un usuario con permiso administrador, tendra funciones 
 * especiales como pacientes, odontologod, servicios etc
 */
const HomeAdmin = () => {
  const [pacientes, setPacientes] = useState([]);
  const [cargando, setCargando] = useState(true);

  //cargar los pacientes que estan almecenados en la db
  useEffect(() => {
    obtenerPacientes() //apiRest en node.js
      .then(res => {
        setPacientes(res.data);
      })
      .catch(err => {
        setPacientes([]);
      })
      .finally(() => setCargando(false)); 
  }, []);

  return (
    <>
      <Navbar />
      <div className="flex flex-column min-h-screen align-items-center bg-blue-50 pt-0 px-4 pb-4">
        <div className="text-center mb-5">
          <h1 className="text-3xl font-bold text-primary mb-2">¡Bienvenido, Administrador!</h1>
          <p className="text-lg">Aquí podrás gestionar tus pacientes y más funcionalidades.</p>
        </div>
        <div className="w-full max-w-3xl">
          <h2 className="text-2xl font-semibold mb-4">Pacientes</h2>
          <DataTable value={pacientes} loading={cargando} paginator rows={5} emptyMessage="No hay pacientes registrados.">
            <Column field="id" header="ID" style={{ width: '80px' }} />
            <Column field="nombre" header="Nombre" />
            <Column field="apellido" header="Apellido" />
            <Column field="email" header="Correo" />
            <Column field='fecha_nacimiento' header = "Fecha Nacimiento"/>
            <Column field='celular' header = "Cel"/>

            {/* Agrega más columnas según tu modelo */}
          </DataTable>
        </div>
      </div>
    </>
  );
};

export default HomeAdmin;