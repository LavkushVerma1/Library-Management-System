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
        <div className="grid min-h-screen place-items-center bg-[#E5ECE6] px-4 py-8 text-[#293C32]">

            <div className="my-auto w-full max-w-md rounded-2xl border border-[#9DAFA2] bg-[#F1F4F0] p-6 shadow-[0_16px_38px_rgba(24,56,43,0.16)] sm:p-8">

                <div className="text-center mb-8">

                    <img
                        src="https://assets.findmycollege.com/FMC_IMAGES/34133/logo.png"
                        alt="College logo"
                        className="mx-auto mb-4 h-16 w-16 rounded-xl border border-[#9DAFA2] bg-[#F8FAF7] p-1.5 object-contain shadow-sm"
                    />

                    <h1 className="text-2xl font-extrabold tracking-wide text-[#18382B]">
                        LMS
                    </h1>

                    <h2 className="text-2xl font-bold text-[#18382B] mt-3">
                        Create Account
                    </h2>

                    <p className="text-[#293C32] mt-2">
                        Register as a library member
                    </p>

                </div>

                <MemberRegistrationForm onRegister={handleRegister} />

                <div className="text-center mt-6">

                    <p className="text-[#293C32] text-sm">
                        Already have an account?

                        <Link
                            to="/login"
                            className="text-[#205F79] font-semibold ml-1 hover:text-[#173F53] underline decoration-[#8BB5C9] underline-offset-2"
                        >
                            Login
                        </Link>
                    </p>

                </div>

                <p className="text-center text-xs text-[#52655A] mt-8">
                    Library Management System © 2026
                </p>

            </div>
        </div>
    );
}