//formulario de registro de usuario

import React, { useState } from "react";
import "../styles/auth.css";

const API_URL = import.meta.env.VITE_API_BASE_URL;

export const Register = () => {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [documentNumber, setDocumentNumber] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username,
          email,
          password,
          documentNumber,
        }),
      });

      const data = await response.json();

      if (response.ok && data.token) {
        // muestra token en caso de exito
        setMessageType("success");
        setMessage(
          `Usuario registrado correctamente, el token generado es ${data.token}`
        );
        setUsername("");
        setEmail("");
        setPassword("");
        setDocumentNumber("");
      } else {
        setMessageType("error");
        const errorMsg = data.message || "Error desconocido";
        setMessage(`Error al hacer proceso de registro de nuevo usuario, error: ${errorMsg}`);
      }
    } catch (error) {
      setMessageType("error");
      setMessage(
        `Error al hacer proceso de registro de nuevo usuario, error: ${error.message}`
      );
    } finally {
      setLoading(false);
    }
  };

  // formulario crear nuevo usuario
  return (
    <form className="form" onSubmit={handleRegister}>
      <p id="heading">Registrarse</p>

      <div className="field">
        <svg
          className="input-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm2-3a2 2 0 1 1-4 0 2 2 0 0 1 4 0Zm.078-9.75a.5.5 0 0 0-.5.5c0 1.079-.02 4.34-1.668 5.471.19.205.489.483.882.483.414 0 .829-.158 1.026-.477C13.332 9.75 13.532 7.736 13.532 5.25a.5.5 0 0 0-.5-.5h-.006Z"></path>
        </svg>
        <input
          placeholder="Usuario"
          className="input-field"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <svg
          className="input-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M13.106 7.222c0-2.967-2.249-5.032-5.482-5.032-3.35 0-5.646 2.318-5.646 5.702 0 3.493 2.235 5.708 5.762 5.708.862 0 1.689-.123 2.304-.335v-.862c-.43.199-1.354.328-2.29.328-2.926 0-4.813-1.88-4.813-4.798 0-2.844 1.921-4.881 4.594-4.881 2.735 0 4.608 1.688 4.608 4.156 0 1.682-.554 2.769-1.416 2.769-.492 0-.772-.28-.772-.76V5.206H8.923v.834h-.11c-.266-.595-.881-.964-1.6-.964-1.4 0-2.378 1.162-2.378 2.823 0 1.737.957 2.906 2.379 2.906.8 0 1.415-.39 1.709-1.087h.11c.081.67.703 1.148 1.503 1.148 1.572 0 2.57-1.415 2.57-3.643zm-7.177.704c0-1.197.54-1.907 1.456-1.907.93 0 1.524.738 1.524 1.907S8.308 9.84 7.371 9.84c-.895 0-1.442-.725-1.442-1.914z"></path>
        </svg>
        <input
          autoComplete="off"
          placeholder="Correo"
          className="input-field"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <svg
          className="input-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M11 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM8 7a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm.256 7a4.474 4.474 0 0 1-.8-1.455l.337-.021c.815.555 1.979.666 2.684.666.653 0 1.647-.098 2.54-.236l.258 1.479-.86.372c-.900.808-1.679.946-2.159.946H8.256Z"></path>
        </svg>
        <input
          placeholder="Documento"
          className="input-field"
          type="text"
          value={documentNumber}
          onChange={(e) => setDocumentNumber(e.target.value)}
          required
        />
      </div>

      <div className="field">
        <svg
          className="input-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="16"
          height="16"
          fill="currentColor"
          viewBox="0 0 16 16"
        >
          <path d="M8 1a2 2 0 0 1 2 2v4H6V3a2 2 0 0 1 2-2zm3 6V3a3 3 0 0 0-6 0v4a2 2 0 0 0-2 2v5a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2z"></path>
        </svg>
        <input
          placeholder="Contraseña"
          className="input-field"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <div className="btn">
        <button
          className="button1"
          type="submit"
          disabled={loading}
        >
          {loading ? "Cargando..." : "Registrarse"}
        </button>
      </div>

      {message && (
        <div className={`message-box ${messageType}`}>
          <p>{message}</p>
        </div>
      )}
    </form>
  );
};
