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
                    className="bg-[#FCE9E5] border border-[#D89A8D] text-[#792820] px-4 py-3 rounded-lg mb-5 text-sm"
                >
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="flex flex-col gap-2">
                    <label className="block text-sm font-semibold text-[#293C32]" htmlFor="registration-name">Full Name</label>
                    <input
                        id="registration-name"
                        type="text"
                        name="name"
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full min-h-11 px-4 py-3 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:ring-4 focus:ring-[#234B3A]/20 focus:border-[#234B3A]"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="block text-sm font-semibold text-[#293C32]" htmlFor="registration-roll">Roll Number</label>
                    <input
                        id="registration-roll"
                        type="text"
                        name="rollNo"
                        placeholder="e.g. 2024CS101"
                        value={formData.rollNo}
                        onChange={handleChange}
                        required
                        className="w-full min-h-11 px-4 py-3 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:ring-4 focus:ring-[#234B3A]/20 focus:border-[#234B3A]"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="block text-sm font-semibold text-[#293C32]" htmlFor="registration-branch">Branch</label>
                    <input
                        id="registration-branch"
                        type="text"
                        name="branch"
                        placeholder="e.g. Computer Science"
                        value={formData.branch}
                        onChange={handleChange}
                        required
                        className="w-full min-h-11 px-4 py-3 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:ring-4 focus:ring-[#234B3A]/20 focus:border-[#234B3A]"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="block text-sm font-semibold text-[#293C32]" htmlFor="registration-phone">Phone Number</label>
                    <input
                        id="registration-phone"
                        type="tel"
                        name="phone"
                        placeholder="10-digit phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        pattern="[0-9]{10}"
                        maxLength={10}
                        required
                        className="w-full min-h-11 px-4 py-3 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:ring-4 focus:ring-[#234B3A]/20 focus:border-[#234B3A]"
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="block text-sm font-semibold text-[#293C32]" htmlFor="registration-email">Email Address</label>
                    <input
                        id="registration-email"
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
                    <label className="block text-sm font-semibold text-[#293C32]" htmlFor="registration-password">Password</label>
                    <input
                        id="registration-password"
                        type="password"
                        name="password"
                        placeholder="At least 8 characters"
                        value={formData.password}
                        onChange={handleChange}
                        minLength={8}
                        required
                        className="w-full min-h-11 px-4 py-3 border border-[#9DAFA2] rounded-lg bg-[#F8FAF7] text-[#293C32] outline-none focus:ring-4 focus:ring-[#234B3A]/20 focus:border-[#234B3A]"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full min-h-11 bg-[#234B3A] hover:bg-[#173526] text-white font-semibold py-3 rounded-lg transition shadow-[0_5px_12px_rgba(24,56,43,0.24)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {loading ? loadingLabel : submitLabel}
                </button>
            </form>
        </>
    );
}
