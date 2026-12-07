import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Login() {

    const navigate = useNavigate();
    const { login } = useAuth();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));

        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        try {
            setLoading(true);

            const data = await login({
                email: formData.email.trim(),
                password: formData.password
            });

            if (data.role === "ADMIN") {
                navigate("/admin", { replace: true });
            } else {
                navigate("/member", { replace: true });
            }

        } catch (err) {

            if (err.response) {
                setError(
                    err.response.data?.message ||
                    err.response.data?.error ||
                    "Invalid email or password"
                );
            } else {
                setError(err.message || "Cannot reach server. Is the backend running?");
            }

        } finally {
            setLoading(false);
        }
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
                        Welcome Back
                    </h2>

                    <p className="text-[#293C32] mt-2">
                        Sign in to your library account
                    </p>

                </div>

                {error && (
                    <div
                        role="alert"
                        className="bg-[#FCE9E5] border border-[#D89A8D] text-[#792820] px-4 py-3 rounded-lg mb-5 text-sm"
                    >
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">

                    <div className="flex flex-col gap-2">
                        <label className="block text-sm font-semibold text-[#293C32]" htmlFor="login-email">Email Address</label>
                        <input
                            id="login-email"
                            type="email"
                            name="email"
                            placeholder="e.g. alex@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full min-h-11 px-4 py-3 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:ring-4 focus:ring-[#234B3A]/20 focus:border-[#234B3A]"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="block text-sm font-semibold text-[#293C32]" htmlFor="login-password">Password</label>
                        <input
                            id="login-password"
                            type="password"
                            name="password"
                            placeholder="Enter your password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            className="w-full min-h-11 px-4 py-3 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:ring-4 focus:ring-[#234B3A]/20 focus:border-[#234B3A]"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full min-h-11 bg-[#234B3A] hover:bg-[#173526] text-white font-semibold py-3 rounded-lg transition shadow-[0_5px_12px_rgba(24,56,43,0.24)] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Signing In..." : "Login"}
                    </button>

                </form>

                <div className="text-center mt-6">

                    <p className="text-[#293C32] text-sm">
                        Don&apos;t have an account?

                        <Link
                            to="/register"
                            className="text-[#205F79] font-semibold ml-1 hover:text-[#173F53] underline decoration-[#8BB5C9] underline-offset-2"
                        >
                            Register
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
