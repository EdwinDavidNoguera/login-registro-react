import React from 'react';
import { Menubar } from 'primereact/menubar';
import { useNavigate } from 'react-router-dom';
import authService from "../api/authenticatedService";


//Funcion para crear el navbar
    
const Navbar = () => {

    const token = localStorage.getItem("token");
    const navigate = useNavigate(); //se ejecuta la funcion direcyamente 

    const handleCerrarSesion = () => {
    authService.cerrarSesion();
    navigate ('/login')
    }

    const items = [
        {
            label: 'Inicio',
            icon: 'pi pi-home',
            command: () => navigate('/')
        },
        {
            label: 'Servicios',
            icon: 'pi pi-briefcase',
            command: () => navigate('/servicios')
        },
        {
            label: 'Contacto',
            icon: 'pi pi-phone',
            command: () => navigate('/contacto')
        }, 

        ];

        //solo si hay token, que es lo mismo que usuario autenticad
        if (token) {
            items.push({
                label: 'Cerrar Sesión',
                icon: 'pi pi-sign-out',
                command: handleCerrarSesion
            })
        }

    //Variable para obtener el logo
    const start = <img alt="logo" src="../public/logo.png" height="80" className="mr-2" />;

    return (
        //Retornar el navbar
        <div className="card" style={{ padding: 0 }}>
            <div className="flex justify-content-between align-items-center w-full">
                <Menubar model={items} start={start} className="w-full border-none shadow-none" />
            </div>
        </div>
    );
};

export default Navbar;
