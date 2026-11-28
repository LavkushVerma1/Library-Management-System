import { Navigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

const ProtectedRoute = ({ allowedRole, children }) => {

    const { isAuthenticated, role } = useAuth();

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (role !== allowedRole) {
        const fallbackPath =
            role === "ADMIN" ? "/admin" : role === "MEMBER" ? "/member" : "/login";
        return <Navigate to={fallbackPath} replace />;
    }

    return children;
};

export default ProtectedRoute;