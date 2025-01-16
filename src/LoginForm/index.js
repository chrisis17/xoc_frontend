import React from 'react';
import { useNavigate } from 'react-router-dom';

import './LoginForm.css'
import { getUsers } from '../api';

function LoginForm() {
    const [users, setUsers] = React.useState([]);
    const [username, setUsername] = React.useState(""); 
    const [password, setPassword] = React.useState("");
    const navigate = useNavigate();

    // Función para manejar el click del botón
    const handleLoginClick = async () => {
        try {
        // Llama a la API para obtener los usuarios
        const data = await getUsers();
        setUsers(data); // Guarda los datos en el estado
        
        // Verifica si el usuario y contraseña coinciden con los datos de la API
        const userFound = data.find(
            (user) => {
                return user.username === username && user.password === password;
            }
        );

        if (userFound) {
            console.log("¡Ingreso!"); // Usuario y contraseña coinciden
            navigate('/dashboard');
        } else {
            console.log("Usuario o contraseña incorrectos."); // No coinciden
            console.log("usuario escrito: ", username);
            console.log("contraseña escrita: ", password);
            console.log("data: ", data);
        }

        } catch (error) {
        console.error("Error al cargar los usuarios:", error);
        }
    };


    return (
      <div className="Login-box">
        <h1>LOGIN</h1>
        <input
          className="User-input" 
          placeholder="Usuario" 
          value={username} // Asigna el estado al input
          onChange={(e) => setUsername(e.target.value)} // Actualiza el estado al escribir
        />
        <input 
          className="Pass-input" 
          placeholder="Contraseña" 
          type="password" 
          value={password} // Asigna el estado al input
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="SignIn-button" onClick={handleLoginClick}>Iniciar Sessión</button>
    </div>
    );
};

export { LoginForm };