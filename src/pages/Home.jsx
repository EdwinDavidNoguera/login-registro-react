import React from "react";
import { Link } from "react-router-dom";
import { PrimeIcons } from "primereact/api";
import Navbar from "../layouts/Navbar";

const Home = () => {
  return (
    <>
    <Navbar/>
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg,rgb(255, 255, 255) 0%,rgb(111, 116, 124) 100%)",
          padding: "2rem",
          gap: "2rem",
          flexWrap: "wrap",
          paddingTop: "2rem",
          marginTop: "2rem",
        }}
      >
        {/* Cuadro de bienvenida */}
        <div
          style={{
            background: "#fff",
            padding: "2.5rem 3rem",
            borderRadius: "20px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
            textAlign: "center",
            flex: "1 1 360px",
            maxWidth: "500px",
          }}
        >
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: "100px",
              height: "100px",
              borderRadius: "50%",
              background: "linear-gradient(135deg, #2e86de 60%, #cfdef3 100%)",
              marginBottom: "1.5rem",
              boxShadow: "0 2px 10px rgba(46,134,222,0.15)",
            }}
          >
            <i
              className={`pi ${PrimeIcons.USERS}`}
              style={{ fontSize: 44, color: "#fff" }}
            />
          </span>
          <h1
            style={{
              color: "#2e86de",
              marginBottom: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              margin: "0 auto",
            }}
          >
            <i
              className={`pi ${PrimeIcons.USER}`}
              style={{ fontSize: 32, color: "#2e86de" }}
            />
            Bienvenido Estas en el home
          </h1>
          <p style={{ color: "#444", marginBottom: "1.5rem", fontSize: 17 }}>
            Tu salud bucal es nuestra prioridad. <br />
            Gestiona tus citas y accede a servicios odontológicos de calidad.
          </p>
          <Link
            to="/login"
            style={{
              padding: "0.8rem 2.2rem",
              background: "#2e86de",
              color: "#fff",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: 17,
              boxShadow: "0 2px 8px rgba(46,134,222,0.15)",
              transition: "background 0.2s",
            }}
          >
            Iniciar Sesión
          </Link>

          <Link
            to="/registro"
            style={{
              padding: "0.8rem 2.2rem",
              marginLeft: "10px",
              background: "#2e86de",
              color: "#fff",
              borderRadius: "8px",
              textDecoration: "none",
              fontWeight: "bold",
              fontSize: 17,
              boxShadow: "0 2px 8px rgba(46,134,222,0.15)",
              transition: "background 0.2s",
            }}
          >
            Registrarme
          </Link>

          <div style={{ marginTop: 24, fontSize: 14, color: "#888" }}>
            ¿Eres administrador u odontólogo? Usa tu cuenta asignada.
          </div>
        </div>

        {/* Segundo cuadro de información */}
        <div
          style={{
            background: "#fff",
            padding: "2.5rem 3rem",
            borderRadius: "20px",
            boxShadow: "0 4px 24px rgba(0,0,0,0.10)",
            textAlign: "left",
            flex: "1 1 360px",
            maxWidth: "500px",
          }}
        >
          <h2 style={{ color: "#2e86de", marginBottom: 12 }}>
            ¿Quiénes somos?
          </h2>
          <p style={{ color: "#444", fontSize: 16, lineHeight: "1.6" }}>
            En <strong>Dental Life Plus</strong> nos especializamos en brindar
            atención odontológica integral con un enfoque humano y profesional.
          </p>
          <p
            style={{
              color: "#444",
              fontSize: 16,
              lineHeight: "1.6",
              marginTop: 10,
            }}
          >
            Nuestro equipo está comprometido con tu bienestar. Agilizamos tus
            citas y mejoramos tu experiencia en cada visita.
          </p>
          <p
            style={{
              color: "#444",
              fontSize: 16,
              lineHeight: "1.6",
              marginTop: 10,
            }}
          >
            ¡Gracias por confiar en nosotros!
          </p>
        </div>
      </div>
    </>
  );
};

export default Home;
