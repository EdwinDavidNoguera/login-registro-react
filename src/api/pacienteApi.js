import axios from "axios";

const API_URL = "http://localhost:3500/pacientes";

// Función para obtener el token desde localStorage y retornar headers solo si hay token
const getAuthHeaders = () => {
  const token = localStorage.getItem('token'); 
  return token
    ? { headers: { Authorization: `Bearer ${token}` } }
    : {};
};


//Funcion para obtener todos los pacientes (solo admin)
//Funcion para obtener todos los pacientes (solo admin)
export const obtenerPacientes = () => 
  axios.get(API_URL, getAuthHeaders());

// //Funcion para crear un nuevo paciente (solo admin)
// export const crearPaciente = (paciente) => 
//   axios.post(API_URL, paciente, getAuthHeader());

// //Funcion para actualizar un paciente por ID (solo admin)
// export const actualizarPaciente = (id, paciente) => 
//   axios.put(`${API_URL}/${id}`, paciente, getAuthHeader());

// //Funcion para eliminar un paciente por ID (solo admin)
// export const eliminarPaciente = (id) => 
//   axios.delete(`${API_URL}/${id}`, getAuthHeader());

// //Funcion para obtener el total de pacientes (solo admin)
// export const totalPacientes = () => 
//   axios.get(`${API_URL}/total`, getAuthHeader());
