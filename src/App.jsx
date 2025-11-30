  // componente principal de la aplicacion
  // contiene la barra superior y el selector para alternar entre iniciar sesion y registrarse
import React, { useState } from "react";
import { Login } from "./components/Login";
import { Register } from "./components/Register";
import "./styles/auth.css";

export const App = () => {
  const [currentPage, setCurrentPage] = useState("login");

  return (
    <div className="app-wrapper">
      <nav className="navbar">
        <div className="navbar-content">
          <h1 className="navbar-title">📋 Registros de Usuario</h1>
        </div>
      </nav>
      <div className="auth-container">
        <div className="auth-wrapper">
          {/* selector para cambiar entre iniciar sesion y registrarse */}
          <div className="radio-inputs">
            <label className="radio">
              <input
                type="radio"
                name="auth"
                checked={currentPage === "login"}
                onChange={() => setCurrentPage("login")}
              />
              <span className="radio-item">Iniciar Sesión</span>
            </label>
            <label className="radio">
              <input
                type="radio"
                name="auth"
                checked={currentPage === "register"}
                onChange={() => setCurrentPage("register")}
              />
              <span className="radio-item">Registrarse</span>
            </label>
          </div>
          {/* renderizar formulario segun la opcion seleccionada */}
          {currentPage === "login" ? <Login /> : <Register />}
        </div>
      </div>
    </div>
  );
};
