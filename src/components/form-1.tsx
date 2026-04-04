"use client";
import React, { useState } from "react";
import {
    User,
    Mail,
    MessageSquare,
    ArrowRight,
    Loader2,
} from "lucide-react";
import toast from "react-hot-toast";

type FormData = {
    fullName: string;
    companyName: string;
    companyAddress: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

export default function Contact() {
    const [formData, setFormData] = useState<FormData>({
        fullName: "",
        companyName: "",
        companyAddress: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [errors, setErrors] = useState<FormErrors>({});
    const [loading, setLoading] = useState(false);

    const validate = () => {
        const newErrors: FormErrors = {};

        if (!formData.fullName) newErrors.fullName = "Full name is required";
        if (!formData.email) newErrors.email = "Email is required";
        if (!/\S+@\S+\.\S+/.test(formData.email))
            newErrors.email = "Invalid email format";
        if (!formData.message) newErrors.message = "Project brief is required";

        return newErrors;
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

        // clear error on typing
        setErrors((prev) => ({
            ...prev,
            [e.target.name]: "",
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            toast.error("Please fix the errors in the form");
            return;
        }

        try {
            setLoading(true);

            const res = await fetch("/api/contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            const data = await res.json();

            if (!data.success) throw new Error();

            toast.success("Message sent successfully. We will get back to you soon!");

            setFormData({
                fullName: "",
                companyName: "",
                companyAddress: "",
                email: "",
                phone: "",
                subject: "",
                message: "",
            });
        } catch {
            toast.error("Something went wrong");
        } finally {
            setLoading(false);
        }
    };

    const inputStyle =
        "flex items-center mt-2 h-10 pl-3 border border-slate-300 rounded-full focus-within:ring-2 focus-within:ring-indigo-400 transition-all overflow-hidden";

    const errorText = "text-red-500 text-xs mt-1";

    return (
        <form
            onSubmit={handleSubmit}
            className="flex flex-col items-center text-sm text-slate-800 mt-36"
        >
            <p className="text-xs bg-indigo-200 text-indigo-600 font-medium px-3 py-1 rounded-full">
                Contact Us
            </p>

            <h1 className="text-4xl font-bold py-4 text-center">
                Let’s Get In Touch.
            </h1>

            <div className="max-w-md w-full px-4">
                {/* Full Name */}
                <label className="font-medium">Full Name</label>
                <div className={inputStyle}>
                    <User size={18} className="text-slate-500" />
                    <input
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="h-full px-2 w-full outline-none bg-transparent"
                    />
                </div>
                {errors.fullName && <p className={errorText}>{errors.fullName}</p>}

                {/* Email */}
                <label className="font-medium mt-4">Work Email</label>
                <div className={inputStyle}>
                    <Mail size={18} className="text-slate-500" />
                    <input
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className="h-full px-2 w-full outline-none bg-transparent"
                    />
                </div>
                {errors.email && <p className={errorText}>{errors.email}</p>}

                {/* Message */}
                <label className="font-medium mt-4">Project Brief</label>
                <div className="relative">
                    <MessageSquare className="absolute top-3 left-3 text-slate-500" />
                    <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        rows={4}
                        placeholder="Tell us about your project goals and timeline"
                        className="w-full mt-2 pl-10 p-2 border border-slate-300 rounded-lg outline-none focus:ring-2 focus:ring-indigo-400"
                    />
                </div>
                {errors.message && <p className={errorText}>{errors.message}</p>}

                {/* Submit */}
                <button
                    type="submit"
                    disabled={loading}
                    className="flex items-center justify-center gap-2 mt-6 bg-indigo-500 hover:bg-indigo-600 text-white py-2.5 w-full rounded-full transition disabled:opacity-70"
                >
                    {loading ? (
                        <>
                            <Loader2 className="animate-spin" size={16} />
                            Sending...
                        </>
                    ) : (
                        <>
                            Send Message
                            <ArrowRight size={16} />
                        </>
                    )}
                </button>
            </div>
        </form>
    );
}