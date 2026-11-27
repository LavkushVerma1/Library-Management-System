import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

export default function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        rollNo: "",
        branch: "",
        phone: "",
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

        if (!/^\d{10}$/.test(formData.phone)) {
            setError("Phone number must contain exactly 10 digits.");
            return;
        }

        if (formData.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        try {
            setLoading(true);

            await registerUser({
                name: formData.name.trim(),
                rollNo: formData.rollNo.trim(),
                branch: formData.branch.trim(),
                phone: formData.phone.trim(),
                email: formData.email.trim(),
                password: formData.password
            });

            alert("Registration successful! Please login.");

            navigate("/login", { replace: true });

        } catch (err) {
            const responseData = err.response?.data;

            setError(
                responseData?.message ||
                responseData?.error ||
                responseData?.detail ||
                responseData?.errors?.[0]?.defaultMessage ||
                "Registration failed. Please try again."
            );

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
                        Create Account
                    </h2>

                    <p className="text-gray-500 mt-2">
                        Register as a library member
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
                        type="text"
                        name="name"
                        placeholder="Full Name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                        type="text"
                        name="rollNo"
                        placeholder="Roll Number"
                        value={formData.rollNo}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                        type="text"
                        name="branch"
                        placeholder="Branch"
                        value={formData.branch}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <input
                        type="tel"
                        name="phone"
                        placeholder="10-digit Phone Number"
                        value={formData.phone}
                        onChange={handleChange}
                        pattern="[0-9]{10}"
                        maxLength={10}
                        required
                        className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />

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
                        placeholder="Password (minimum 8 characters)"
                        value={formData.password}
                        onChange={handleChange}
                        minLength={8}
                        required
                        className="w-full px-4 py-3 border rounded-lg outline-none focus:ring-2 focus:ring-indigo-500"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-60"
                    >
                        {loading ? "Creating Account..." : "Register"}
                    </button>

                </form>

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