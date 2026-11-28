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
    sessionStorage.setItem("token", data.token);
    sessionStorage.setItem("tokenType", data.tokenType || "Bearer");
    sessionStorage.setItem("email", data.email);
    sessionStorage.setItem("role", data.role);
    if (data.name) {
        sessionStorage.setItem("name", data.name);
    } else {
        sessionStorage.removeItem("name");
    }

    return data;
};

// Logout
export const logoutUser = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("tokenType");
    sessionStorage.removeItem("email");
    sessionStorage.removeItem("role");
    sessionStorage.removeItem("name");
};

// Check authentication
export const isAuthenticated = () => {
    return !!sessionStorage.getItem("token");
};