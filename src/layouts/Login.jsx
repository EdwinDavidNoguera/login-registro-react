// import React, { useState, useRef } from "react";
// import { useNavigate, Link } from "react-router-dom";
// import "../layouts/Login.css";

// // Componentes de PrimeReact
// import { Card } from "primereact/card";
// import { InputText } from "primereact/inputtext";
// import { Password } from "primereact/password";
// //import { Checkbox } from "primereact/checkbox";
// import { Button } from "primereact/button";
// import { Toast } from "primereact/toast";
// import { ProgressSpinner } from "primereact/progressspinner";

// // Servicio de autenticación (login con JWT)
// import servicioAutenticacion from "../api/authenticatedService";

// // Componente principal de inicio de sesión
// const InicioSesion = () => {
//   // Estados para el formulario
//   const [correo, setCorreo] = useState("");
//   const [contrasena, setContrasena] = useState("");
//   const [recordarme, setRecordarme] = useState(false);
//   const [cargando, setCargando] = useState(false);
//   const [erroresValidacion, setErroresValidacion] = useState({});

//   const toast = useRef(null); // Referencia para mostrar notificaciones
//   const navegar = useNavigate(); // Hook para redirección

//   // Función para validar los campos del formulario
//   const validarFormulario = () => {
//     let errores = {};
//     let esValido = true;

//     if (!correo) {
//       errores.correo = "El correo es obligatorio.";
//       esValido = false;
//     } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
//       errores.correo = "Formato de correo inválido.";
//       esValido = false;
//     }

//     if (!contrasena) {
//       errores.contrasena = "La contraseña es obligatoria.";
//       esValido = false;
//     }

//     setErroresValidacion(errores);
//     return esValido;
//   };

//   // Función que maneja el envío del formulario
//   const manejarEnvio = async (e) => {
//     e.preventDefault();

//     if (!validarFormulario()) {
//       // Mostrar advertencia si hay errores
//       toast.current.show({
//         severity: "warn",
//         summary: "Advertencia",
//         detail: "Por favor, corrige los errores del formulario.",
//         life: 3000,
//       });
//       return;
//     }

//     setCargando(true);
//     setErroresValidacion({});

//     try {
//       // Autenticación con el servicio
//       const rol = await servicioAutenticacion.login(correo, contrasena);

//       toast.current.show({
//         severity: "success",
//         summary: "Login Exitoso",
//         detail: `¡Bienvenido!`,
//         life: 2000,
//       });

//       // Redirección basada en el rol del usuario
//       setTimeout(() => {
//         window.scrollTo({ top: 0, behavior: "smooth" });

//         if (rol === "paciente") {
//           navegar("/paciente");
//         } else if (rol === "odontologo") {
//           navegar("/dr-pedro");
//         } else if (rol === "admin") {
//           navegar("/admin");
//         } else {
//           navegar("/no-autorizado");
//         }
//       }, 1000);
//     } catch (error) {
//       console.error("Error durante el login:", error);

//       const mensaje =
//         error.response && error.response.status === 401
//           ? "Credenciales incorrectas. Verifica tus datos."
//           : "Ha ocurrido un error inesperado. Inténtalo de nuevo.";

//       toast.current.show({
//         severity: "error",
//         summary: "Error de autenticación",
//         detail: mensaje,
//         life: 5000,
//       });
//     } finally {
//       setCargando(false);
//     }
//   };

//   // JSX del formulario de inicio de sesión
//   return (
//     <div className=" flex align-items-center justify-content-center min-h-screen p-2">
//       {/* Notificación tipo toast */}
//       <Toast ref={toast} />

//       {/* Tarjeta de login */}
//       <Card className="container shadow-4 p-4 md:p-6 w-full" style={{ maxWidth: 600 }}>
//         <div className="text-center mb-3">
//           <h2 className="text-3xl font-bold text-900 mt-2 mb-1">
//             ¡Bienvenido, Autenticación con JWT!
//           </h2>
//           <p className="text-base text-600 mb-3">
//             Inicia sesión para acceder a tu cuenta y continuar con tu
//             experiencia personalizada.
//           </p>
//         </div>

//         {/* Formulario */}
//         <form onSubmit={manejarEnvio} className="flex flex-column gap-3">
//           {/* Campo de correo */}
//           <div className="p-inputgroup">
//             <span
//               className="p-inputgroup-addon"
//               style={{ backgroundColor: "var(--blue-500)" }}
//             >
//               <i className="pi pi-user" style={{ color: '#fff', fontSize: '1rem' }}></i>
//             </span>
//             <InputText
//               id="correo"
//               type="email"
//               placeholder="Correo"
//               value={correo}
//               onChange={(e) => setCorreo(e.target.value)}
//               className={`w-full ${erroresValidacion.correo ? "p-invalid" : ""}`}
//             />
//           </div>
//           {erroresValidacion.correo && (
//             <small className="p-error">{erroresValidacion.correo}</small>
//           )}

//           {/* Campo de contraseña */}
//           <div className="p-inputgroup mt-2">
//             <span
//               className="p-inputgroup-addon"
//               style={{ backgroundColor: "var(--blue-500)" }}
//             >
//               <i className="pi pi-lock" style={{ color: '#fff', fontSize: '1rem' }}></i>
//             </span>
//             <Password
//               id="contrasena"
//               placeholder="Contraseña"
//               value={contrasena}
//               onChange={(e) => setContrasena(e.target.value)}
//               toggleMask
//               feedback={false}
//               className={`w-full ${erroresValidacion.contrasena ? "p-invalid" : ""}`}
//               inputClassName="w-full"
//             />
//           </div>
//           {erroresValidacion.contrasena && (
//             <small className="p-error">{erroresValidacion.contrasena}</small>
//           )}

//           {/* Recordarme y enlace a recuperación */}
//           <div className="flex justify-content-between align-items-center mt-2">
//             <div></div>
//             <Link
//               to="/forgot-password"
//               className="text-blue-500 text-sm font-semibold no-underline"
//             >
//               ¿Olvidó su contraseña?
//             </Link>
//           </div>

//           {/* Botón de enviar */}
//           <Button
//             type="submit"
//             label={cargando ? "" : "Ingresar"}
//             className="w-full mt-4 p-button-info flex justify-content-center text-blue-500 bg-violet-500"
//             severity="info"
//             disabled={cargando}
//           >
//             {cargando && (
//               <ProgressSpinner
//                 style={{ width: "1.5rem", height: "1.5rem" }}
//                 strokeWidth="8"
//               />
//             )}
//           </Button>

//           {/* Enlace de registro */}
//           <div className="flex gap-1 justify-content-center mt-2 text-secondary">
//             <span>¿Deseas regresar al inicio?</span>
//             <Link
//               to="/"
//               className="text-blue-500 font-semibold no-underline"
//             >
//               Regresar
//             </Link>
//           </div>
//         </form>
//       </Card>
//     </div>
//   );
// };

// export default InicioSesion;

import React, { useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import "../layouts/Login.css";

// Componentes de PrimeReact
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { ProgressSpinner } from "primereact/progressspinner";

// Servicio de autenticación
import servicioAutenticacion from "../api/authenticatedService";
import Navbar from "./Navbar";

const InicioSesion = () => {
  // Estados del formulario

  const [correo, setCorreo] = useState("");
  const [contrasena, setContrasena] = useState("");
  const [cargando, setCargando] = useState(false);
  const [erroresValidacion, setErroresValidacion] = useState({});

  const toast = useRef(null); // Referencia para notificaciones
  const navegar = useNavigate(); // Navegación

  /**
   * Valida que el correo y la contraseña tengan formato correcto antes de enviar al backend.
   */
  const validarFormulario = () => {
    let errores = {};
    let esValido = true;

    if (!correo) {
      errores.correo = "El correo es obligatorio.";
      esValido = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo)) {
      errores.correo = "Formato de correo inválido.";
      esValido = false;
    }

    if (!contrasena) {
      errores.contrasena = "La contraseña es obligatoria.";
      esValido = false;
    }

    setErroresValidacion(errores);
    return esValido;
  };

  /**
   * Maneja el envío del formulario y la autenticación.
   */
  const manejarEnvio = async (e) => {
    e.preventDefault();

    // Validar campos antes de enviar
    if (!validarFormulario()) {
      toast.current.show({
        severity: "warn",
        summary: "Advertencia",
        detail: "Por favor, corrige los errores del formulario.",
        life: 3000,
      });
      return;
    }

    setCargando(true);
    setErroresValidacion({});

    try {
      // Llamar al servicio de login
      const rol = await servicioAutenticacion.login(correo, contrasena);
      console.log("Rol del usuario:", rol);

      // Éxito: mostrar mensaje
      toast.current.show({
        severity: "success",
        summary: "Login Exitoso",
        detail: `¡Bienvenido!`,
        life: 2000,
      });

      // Redirigir según el rol del usuario
      setTimeout(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });

        if (rol === "paciente") navegar("/paciente");
        else if (rol === "odontologo") navegar("/odontologo");
        else if (rol === "admin") navegar("/admin");
        else navegar("/no-autorizado");
      }, 1000);

    } catch (error) {
        if (error.response) { //tomamos el eerror del backend
          console.error("Error durante el login:", error.response);
          
          // Caso credenciales inválidas
          if (error.response.status === 401) {
            setErroresValidacion({
              correo: "Revisa tu correo",
              contrasena: "Revisa tu contraseña",
            });

            toast.current.show({
              severity: "warn",
              summary: "Credenciales inválidas",
              detail: "Usuario o contraseña incorrecta",
              life: 5000,
            });
          } 
          // Otros errores que vengan del backend
          else if (typeof error.response.data === "object") {
            setErroresValidacion(error.response.data);
            toast.current.show({
              severity: "warn",
              summary: "Errores de validación",
              detail: "Por favor corrige los campos marcados",
              life: 5000,
            });
          } 
          // Error genérico
          else {
            toast.current.show({
              severity: "error",
              summary: "Error de autenticación",
              detail: "Ha ocurrido un error inesperado. Inténtalo de nuevo.",
              life: 5000,
            });
          }
        }
      } finally {
        setCargando(false);
      }

  };

  return (
    <>
      <Navbar/>
      <div className="flex align-items-center justify-content-center min-h-screen p-2">
        <Toast ref={toast} />

        <Card className="container shadow-4 p-4 md:p-6 w-full" style={{ maxWidth: 600 }}>
          <div className="text-center mb-3">
            <h2 className="text-3xl font-bold text-900 mt-2 mb-1">
              ¡Bienvenido, Autenticación con JWT!
            </h2>
            <p className="text-base text-600 mb-3">
              Inicia sesión para acceder a tu cuenta y continuar con tu experiencia personalizada.
            </p>
          </div>

          <form onSubmit={manejarEnvio} className="flex flex-column gap-3">
            {/* Correo */}
            <div className="p-inputgroup">
              <span className="p-inputgroup-addon" style={{ backgroundColor: "var(--blue-500)" }}>
                <i className="pi pi-user" style={{ color: '#fff', fontSize: '1rem' }}></i>
              </span>
              <InputText
                id="correo"
                type="email"
                placeholder="Correo"
                value={correo}
                onChange={(e) => setCorreo(e.target.value)}
                className={`w-full ${erroresValidacion.correo ? "p-invalid" : ""}`}
              />
            </div>
            {erroresValidacion.correo && (
              <small className="p-error">{erroresValidacion.correo}</small>
            )}

            {/* Contraseña */}
            <div className="p-inputgroup mt-2">
              <span className="p-inputgroup-addon" style={{ backgroundColor: "var(--blue-500)" }}>
                <i className="pi pi-lock" style={{ color: '#fff', fontSize: '1rem' }}></i>
              </span>
              <Password
                id="contrasena"
                placeholder="Contraseña"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                toggleMask
                feedback={false}
                className={`w-full ${erroresValidacion.contrasena ? "p-invalid" : ""}`}
                inputClassName="w-full"
              />
            </div>
            {erroresValidacion.contrasena && (
              <small className="p-error">{erroresValidacion.contrasena}</small>
            )}

            {/* Olvidó su contraseña */}
            {/* <div className="flex justify-content-between align-items-center mt-2">
              <div></div>
              <Link to="/forgot-password" className="text-blue-500 text-sm font-semibold no-underline">
                ¿Olvidó su contraseña?
              </Link>
            </div> */}

            {/* Botón */}
            <Button
              type="submit"
              label={cargando ? "" : "Ingresar"}
              className="w-full mt-4 p-button-info flex justify-content-center text-blue-500 bg-violet-500"
              disabled={cargando}
            >
              {cargando && (
                <ProgressSpinner style={{ width: "1.5rem", height: "1.5rem" }} strokeWidth="8" />
              )}
            </Button>

            {/* Enlace de regreso */}
            <div className="flex gap-1 justify-content-center mt-2 text-secondary">
              <span>¿Deseas regresar al inicio?</span>
              <Link to="/" className="text-blue-500 font-semibold no-underline">
                Regresar
              </Link>
            </div>
          </form>
        </Card>
      </div>

    </>
    
  );
};

export default InicioSesion;

