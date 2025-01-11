import axios from "axios";

// URL base de la API
const API_URL = "http://127.0.0.1:8000/api/users/";

const getUsers = async () => {
    try {
        const response = await axios.get(API_URL);
        // Extraer solo los campos requeridos
        return response.data.map(user => ({
            username: user.username,
            password: user.password_hash,
        }));
    } catch (error) {
        console.error("Error al obtener los usuarios:", error);
        throw error;
    }
};

export { getUsers }
