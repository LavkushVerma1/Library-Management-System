import { useState } from "react";

const initialFormData = {
    name: "",
    rollNo: "",
    branch: "",
    phone: "",
    email: "",
    password: ""
};

function getErrorMessage(error) {
    const responseData = error.response?.data;
    const fieldErrors = responseData?.errors;

    return responseData?.message ||
        responseData?.error ||
        responseData?.detail ||
        (Array.isArray(fieldErrors)
            ? fieldErrors[0]?.defaultMessage
            : Object.values(fieldErrors || {})[0]) ||
        "Registration failed. Please try again.";
}

export default function MemberRegistrationForm({
    onRegister,
    submitLabel = "Register",
    loadingLabel = "Creating Account..."
}) {
    const [formData, setFormData] = useState(initialFormData);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setFormData((previous) => ({ ...previous, [name]: value }));
        setError("");
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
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
            await onRegister({
                name: formData.name.trim(),
                rollNo: formData.rollNo.trim(),
                branch: formData.branch.trim(),
                phone: formData.phone.trim(),
                email: formData.email.trim(),
                password: formData.password
            });
        } catch (registrationError) {
            setError(getErrorMessage(registrationError));
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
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
                    {loading ? loadingLabel : submitLabel}
                </button>
            </form>
        </>
    );
}
