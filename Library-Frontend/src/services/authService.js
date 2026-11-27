import api from "../utils/api";

// Register Member
export const registerUser = async (userData) => {
    const response = await api.post(
        "/api/auth/register",
        userData
    );

    return response.data;
};

// Login Admin or Member
export const loginUser = async (credentials) => {
    const response = await api.post(
        "/api/auth/login",
        credentials
    );

    const data = response.data;

    // Save authentication details
    localStorage.setItem("token", data.token);
    localStorage.setItem("tokenType", data.tokenType);
    localStorage.setItem("email", data.email);
    localStorage.setItem("role", data.role);

    return data;
};

// Logout
export const logoutUser = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("tokenType");
    localStorage.removeItem("email");
    localStorage.removeItem("role");
};

// Check authentication
export const isAuthenticated = () => {
    return !!localStorage.getItem("token");
};