import { createContext, useContext, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(
        sessionStorage.getItem("token")
    );

    const [user, setUser] = useState(() => {
        const email = sessionStorage.getItem("email");
        const role = sessionStorage.getItem("role");

        if (!email || !role) {
            return null;
        }

        return { email, role };
    });

    // LOGIN
    const login = async (credentials) => {

        const response = await api.post(
            "/api/auth/login",
            credentials
        );

        const data = response.data;

        if (!data.token) {
            throw new Error("Token not received from backend");
        }

        if (!data.role || !data.email) {
            throw new Error("User information not received from backend");
        }

        // Save authentication details
        sessionStorage.setItem("token", data.token);
        sessionStorage.setItem("tokenType", data.tokenType);
        sessionStorage.setItem("email", data.email);
        sessionStorage.setItem("role", data.role);

        setToken(data.token);

        setUser({
        email: response.data.email,
        role: response.data.role
    });

        return data;
    };

    // REGISTER
    const register = async (userData) => {

        const response = await api.post(
            "/api/auth/register",
            userData
        );

        return response.data;
    };

    // LOGOUT
    const logout = () => {

        sessionStorage.removeItem("token");
        sessionStorage.removeItem("tokenType");
        sessionStorage.removeItem("email");
        sessionStorage.removeItem("role");

        setToken(null);
        setUser(null);
    };

    const value = {
        token,
        user,
        role: user?.role || null,
        email: user?.email || null,
        login,
        register,
        logout,
        isAuthenticated: !!token
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

// CUSTOM HOOK
export const useAuth = () => {

    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside AuthProvider"
        );
    }

    return context;
};