import { locale, addLocale } from "primereact/api";

// necesario para dar formato al calendario de Prime React puede colocarse en index.js:
addLocale('es', {
  firstDayOfWeek: 1,
  dayNames: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"],
  dayNamesShort: ["dom", "lun", "mar", "mié", "jue", "vie", "sáb"],
  dayNamesMin: ["Do", "Lu", "Ma", "Mi", "Ju", "Vi", "Sa"],
  monthNames: [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ],
  monthNamesShort: [
    "ene", "feb", "mar", "abr", "may", "jun",
    "jul", "ago", "sep", "oct", "nov", "dic"
  ],
  today: "Hoy",
  clear: "Limpiar"
});

import React, { useState } from "react";
import { InputText } from "primereact/inputtext"; // Input de texto PrimeReact
import { Password } from "primereact/password";   // Input de contraseña PrimeReact
import { Calendar } from "primereact/calendar";   // Selector de fecha PrimeReact
import { Button } from "primereact/button";       // Botón PrimeReact
import { Dropdown } from "primereact/dropdown";   // Selector desplegable PrimeReact
import { Card } from "primereact/card";           // Tarjeta visual PrimeReact
import { Divider } from "primereact/divider";     // Separador visual PrimeReact
import { Toast } from "primereact/toast";         // Notificaciones PrimeReact
import { useRef } from "react";
import axios from "axios";                        // Cliente HTTP para peticiones al backend
import Navbar from "../layouts/Navbar";           // Barra de navegación personalizada

// Importación de estilos de PrimeReact y PrimeFlex
import "primereact/resources/themes/lara-light-blue/theme.css";
import "primereact/resources/primereact.min.css";
import "primeicons/primeicons.css";
import "primeflex/primeflex.css";

// Opciones para el campo de género
const generos = [
  { label: "Masculino", value: "masculino" },
  { label: "Femenino", value: "femenino" },
  { label: "Otro", value: "otro" },
];

// Componente principal de registro de paciente
const RegistroPaciente = () => {
  // Estado para los datos del formulario
  const [formData, setFormData] = useState({
    nombre: "",
    apellido: "",
    email: "",
    password: "",
    foto_perfil: "",
    fecha_nacimiento: null,
    celular: "",
    genero: null,
  });

  // Estado para mostrar el spinner de carga en el botón
  const [loading, setLoading] = useState(false);

  // Estado para los errores de validación (por campo)
  const [errores, setErrores] = useState({});

  // Referencia para mostrar notificaciones tipo toast
  const toast = useRef(null);

  // Maneja los cambios en los campos del formulario
  const handleCambiosFormulario = (e) => {
    const { name, value } = e.target || e;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Limpia el error del campo editado
    setErrores((prev) => ({ ...prev, [name]: undefined }));
  };

  // Maneja el envío del formulario
  const handleEnviar = async (e) => {
    e.preventDefault();      // Previene el comportamiento por defecto del formulario
    setLoading(true);        // Activa el spinner de carga
    setErrores({});          // Limpia errores previos

    try {
      // Prepara el payload para enviar al backend
      const payload = {
        ...formData,
        rol: "paciente", // El rol se fuerza a "paciente"
      };

      // Envía la petición POST al backend para registrar el paciente
      const res = await axios.post("http://localhost:3500/pacientes", payload);

      // Si el registro es exitoso, muestra un toast de éxito
      toast.current.show({
        severity: "success",
        summary: "Registro exitoso",
        detail: res.data.message,
        life: 4000,
      });

      // Limpia el formulario después del registro exitoso
      setFormData({
        nombre: "",
        apellido: "",
        email: "",
        password: "",
        foto_perfil: "",
        fecha_nacimiento: null,
        celular: "",
        genero: null,
      });
    } catch (error) {
      // Si el backend responde con errores de validación, los guarda en el estado
      if (error.response?.data?.errores) {
        setErrores(error.response.data.errores);
      }
      // Muestra un toast de error con el mensaje del backend o uno genérico
      toast.current.show({
        severity: "error",
        summary: "Error",
        detail: error.response?.data?.message || "Error en el registro",
        life: 4000,
      });
    }

    setLoading(false); // Desactiva el spinner de carga
  };

  // Renderizado del componente
  return (
    <>
      {/* Barra de navegación superior */}
      <Navbar />
      {/* Componente para mostrar notificaciones flotantes */}
      <Toast ref={toast} />
      {/* Contenedor principal centrado y con fondo azul claro */}
      <div className="flex align-items-center justify-content-center min-h-screen bg-blue-50">
        {/* Tarjeta visual para el formulario */}
        <Card
          title={
            <div className="flex align-items-center gap-2">
              <i className="pi pi-user-plus text-3xl text-blue-600" />
              <span className="text-2xl font-bold text-blue-900">Registro de Paciente</span>
            </div>
          }
          className="shadow-4 w-full"
          style={{ maxWidth: 630, borderRadius: 16 }}
        >
          {/* Formulario de registro */}
          <form onSubmit={handleEnviar} className="p-fluid">
            {/* Campo: Nombre */}
            <div className="field mb-3">
              <label htmlFor="nombre" className="font-semibold mb-1">
                Nombre *
              </label>
              <InputText
                id="nombre"
                name="nombre"
                value={formData.nombre}
                onChange={handleCambiosFormulario}
                placeholder="Nombre"
                icon="pi pi-user"
                className={errores.nombre ? "p-invalid" : ""}
              />
              {/* Mensaje de error para el campo nombre */}
              {errores.nombre && <small className="p-error">{errores.nombre}</small>}
            </div>

            {/* Campo: Apellido */}
            <div className="field mb-3">
              <label htmlFor="apellido" className="font-semibold mb-1">
                Apellido *
              </label>
              <InputText
                id="apellido"
                name="apellido"
                value={formData.apellido}
                onChange={handleCambiosFormulario}
                placeholder="Apellido"
                icon="pi pi-user-edit"
                className={errores.apellido ? "p-invalid" : ""}
              />
              {errores.apellido && <small className="p-error">{errores.apellido}</small>}
            </div>

            {/* Campo: Correo electrónico */}
            <div className="field mb-3">
              <label htmlFor="email" className="font-semibold mb-1">
                Correo Electrónico *
              </label>
              <InputText
                id="email"
                name="email"
                value={formData.email}
                onChange={handleCambiosFormulario}
                placeholder="ejemplo@correo.com"
                icon="pi pi-envelope"
                className={errores.email ? "p-invalid" : ""}
              />
              {errores.email && <small className="p-error">{errores.email}</small>}
            </div>

            {/* Campo: Contraseña */}
            <div className="field mb-3">
              <label htmlFor="password" className="font-semibold mb-1">
                Contraseña *
              </label>
              <Password
                id="password"
                name="password"
                value={formData.password}
                onChange={handleCambiosFormulario}
                feedback={true} //muetra una barra de umplimiento
                toggleMask
                placeholder="Contraseña"
                className={`w-full ${errores.password ? "p-invalid" : ""}`}
                
              />
              {errores.password && <small className="p-error">{errores.password}</small>}
            </div>

            {/* Campo: Foto de perfil (opcional) */}
            <div className="field mb-3">
              <label htmlFor="foto_perfil" className="font-semibold mb-1">
                URL Foto de Perfil
              </label>
              <InputText
                id="foto_perfil"
                name="foto_perfil"
                value={formData.foto_perfil}
                onChange={handleCambiosFormulario}
                placeholder="Opcional"
                icon="pi pi-image"
                className={errores.foto_perfil ? "p-invalid" : ""}
              />
              {errores.foto_perfil && <small className="p-error">{errores.foto_perfil}</small>}
            </div>

            {/* Campo: Fecha de nacimiento */}
            <div className="field mb-3">
              <label htmlFor="fecha_nacimiento" className="font-semibold mb-1">
                Fecha de Nacimiento *
              </label>
              <Calendar
                id="fecha_nacimiento"
                name="fecha_nacimiento"
                value={formData.fecha_nacimiento}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, fecha_nacimiento: e.value }))
                }
                showIcon
                dateFormat="yy-mm-dd"
                maxDate={new Date()}
                placeholder="Selecciona la fecha"
                className={`w-full ${errores.fecha_nacimiento ? "p-invalid" : ""}`}
                locale="es"
              />
              {errores.fecha_nacimiento && <small className="p-error">{errores.fecha_nacimiento}</small>}
            </div>

            {/* Campo: Celular */}
            <div className="field mb-3">
              <label htmlFor="celular" className="font-semibold mb-1">
                Celular *
              </label>
              <InputText
                id="celular"
                name="celular"
                value={formData.celular}
                onChange={handleCambiosFormulario}
                placeholder="Ej: 3123456789"
                icon="pi pi-phone"
                className={errores.celular ? "p-invalid" : ""}
              />
              {errores.celular && <small className="p-error">{errores.celular}</small>}
            </div>

            {/* Campo: Género */}
            <div className="field mb-4">
              <label htmlFor="genero" className="font-semibold mb-1">
                Género *
              </label>
              <Dropdown
                id="genero"
                name="genero"
                value={formData.genero}
                options={generos}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, genero: e.value }))
                }
                placeholder="Seleccione un género"
                className={`w-full ${errores.genero ? "p-invalid" : ""}`}
                showClear
              />
              {errores.genero && <small className="p-error">{errores.genero}</small>}
            </div>

            {/* Separador visual */}
            <Divider />

            {/* Botón de envío */}
            <Button
              type="submit"
              label={loading ? "Registrando..." : "Registrar"}
              icon="pi pi-user-plus"
              loading={loading}
              className="p-button-rounded p-button-success w-full"
              style={{ fontSize: "1.1rem", background: '#5e99f1ff' }}
            />
          </form>
        </Card>
      </div>
    </>
  );
};

export default RegistroPaciente;