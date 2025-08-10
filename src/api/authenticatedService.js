import axios from 'axios';

// URL base del backend
const API_URL = 'http://localhost:3500';

/**
 * Función para iniciar sesión cuyos parametros son 2 y verifica en la db la existencia del usuario.
 * @param {string} email - Correo del usuario.
 * @param {string} password - Contraseña del usuario.
 * @returns {Promise<string>} El primer rol del usuario (ej. "paciente").
 */
const login = async (email, password) => {
    try {
        // Cuerpo de la petición
        const requestBody = {
            email,
            password
        };

        // Realizar la petición POST al backend
        // Nota: Aquí usamos await para esperar la respuesta
        const response = await axios.post(`${API_URL}/login`, requestBody);

        // Extraemos datos que devuelve el backend
        const { token, id, rol } = response.data;

        // Guardar datos en localStorage para mantener sesión
        localStorage.setItem('token', token);
        localStorage.setItem('id', id);
        localStorage.setItem('rol', rol);

        // Retornar el primer rol para decidir la redirección
        return rol; // Ejemplo: "paciente", "odontologo", etc.

    } catch (error) {
        throw error; // Lanza el error completo que vine del backend para manejarlo en el login 
    }
};

/**
 * funcion encargada de cerrar la sesion para cualquier usuario
 * tomamos el token que se almacena en storage para reconocer un usuario
 * opcionalmente podemos redirigir al inicio
 */
const cerrarSesion = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('id');
    localStorage.removeItem('rol');
    //window.location.href = "/login"; // Redirigir a la página de login opcional
};
// Exportamos las funciones de autenticación
const authService = {
    login, cerrarSesion
};

export default authService;
