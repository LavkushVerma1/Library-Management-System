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
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-blue-100 px-4 py-10">

            <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-8">

                <div className="text-center mb-8">

                    <h1 className="text-4xl font-extrabold text-indigo-600">
                        LMS
                    </h1>

                    <h2 className="text-2xl font-bold text-gray-800 mt-4">
                        Welcome Back
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Sign in to your library account
                    </p>

                </div>

                {error && (
                    <div
                        role="alert"
                        className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded-lg mb-5 text-sm"
                    >
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
                    >
                        {loading ? "Signing In..." : "Login"}
                    </button>

                </form>

                <div className="text-center mt-6">

                    <p className="text-gray-600 text-sm">
                        Don&apos;t have an account?

                        <Link
                            to="/register"
                            className="text-indigo-600 font-semibold ml-1"
                        >
                            Register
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
