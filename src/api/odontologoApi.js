import axios from 'axios';

const API_URL = '/odontologos';

//Funcion para obtener el token desde localStorage solo si existe
const getAuthHeaders = () => {
    const token = localStorage.getItem('token'); //Obtener el token desde localStorage
    return token
        ? { headers: { Authorization: `Bearer ${token}` } } //Retornar el token en el header
        : {}; //Retornar un objeto vacio si no hay token
};

//Funcion para obtener todos los odontologos (solo admin)
export const getOdontologos = () =>
    axios.get(API_URL, getAuthHeaders());

// //Funcion para obtener odontologo por ID (admin o el propio odontologo)
// export const getOdontologoById = (id) =>
//     axios.get(`${API_URL}/${id}`, getAuthHeaders());

// //Funcion para crear un nuevo odontologo (solo admin)
// export const createOdontologo = (data) =>
//     axios.post(API_URL, data, getAuthHeaders());

// //Funcion para actualizar odontologo por ID (admin o el propio odontologo)
// export const updateOdontologo = (id, data) =>
//     axios.put(`${API_URL}/${id}`, data, getAuthHeaders());

// //Funcion para eliminar odontologo por ID (solo admin)
// export const deleteOdontologo = (id) =>
//     axios.delete(`${API_URL}/${id}`, getAuthHeaders());
