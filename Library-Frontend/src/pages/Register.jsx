import { Link, useNavigate } from "react-router-dom";
import MemberRegistrationForm from "../components/MemberRegistrationForm";
import { registerUser } from "../services/authService";

export default function Register() {
    const navigate = useNavigate();

    const handleRegister = async (formData) => {
        await registerUser(formData);
        alert("Registration successful! Please login.");
        navigate("/login", { replace: true });
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 px-4 py-10">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

                <div className="text-center mb-8">

                    <h1 className="text-4xl font-extrabold text-indigo-600">
                        LMS
                    </h1>

                    <h2 className="text-2xl font-bold text-gray-800 mt-4">
                        Create Account
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Register as a library member
                    </p>

                </div>

                <MemberRegistrationForm onRegister={handleRegister} />

                <div className="text-center mt-6">

                    <p className="text-gray-600 text-sm">
                        Already have an account?

                        <Link
                            to="/login"
                            className="text-indigo-600 font-semibold ml-1"
                        >
                            Login
                        </Link>
                    </p>

                </div>

                <p className="text-center text-xs text-gray-400 mt-8">
                    Library Management System © 2026
                </p>

            </div>
        </div>
    );
}