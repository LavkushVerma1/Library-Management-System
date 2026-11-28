import { createContext, useCallback, useContext, useEffect, useState } from "react";
import api from "../api/axios";

const AuthContext = createContext(null);

const isTokenExpired = (jwt) => {
    if (!jwt) return true;
    try {
        const parts = jwt.split(".");
        if (parts.length !== 3) return true;
        const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
        const payload = JSON.parse(atob(base64));
        if (!payload.exp) return false;
        return payload.exp * 1000 <= Date.now();
    } catch {
        return true;
    }
};

const clearStoredAuth = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("tokenType");
    sessionStorage.removeItem("email");
    sessionStorage.removeItem("role");
    sessionStorage.removeItem("name");
};

export const AuthProvider = ({ children }) => {

    const [token, setToken] = useState(() => {
        const storedToken = sessionStorage.getItem("token");
        const email = sessionStorage.getItem("email");
        const role = sessionStorage.getItem("role");

        if (!storedToken || !email || !role || isTokenExpired(storedToken)) {
            clearStoredAuth();
            return null;
        }

        return storedToken;
    });

    const [user, setUser] = useState(() => {
        const storedToken = sessionStorage.getItem("token");
        const email = sessionStorage.getItem("email");
        const role = sessionStorage.getItem("role");
        const name = sessionStorage.getItem("name");

        if (!storedToken || !email || !role || isTokenExpired(storedToken)) {
            return null;
        }

        return { email, role, name: name || "" };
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
        sessionStorage.setItem("tokenType", data.tokenType || "Bearer");
        sessionStorage.setItem("email", data.email);
        sessionStorage.setItem("role", data.role);
        if (data.name) {
            sessionStorage.setItem("name", data.name);
        } else {
            sessionStorage.removeItem("name");
        }

        setToken(data.token);

        setUser({
            email: data.email,
            role: data.role,
            name: data.name || ""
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
    const logout = useCallback(() => {
        clearStoredAuth();
        setToken(null);
        setUser(null);
    }, []);

    useEffect(() => {
        const handleUnauthorized = () => {
            logout();
        };
        window.addEventListener("auth:unauthorized", handleUnauthorized);
        return () => window.removeEventListener("auth:unauthorized", handleUnauthorized);
    }, [logout]);

    const value = {
        token,
        user,
        role: user?.role || null,
        email: user?.email || null,
        login,
        register,
        logout,
        isAuthenticated: Boolean(token && user)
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