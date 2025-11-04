import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { toast } from "sonner";

const ContactPage = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section className="min-h-screen dark:bg-[#141414] bg-gray-50 py-20 px-6">
            <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
                {/* Left Section */}
                <div>
                    <h2 className="text-4xl font-extrabold text-gray-800 dark:text-gray-100 mb-6">
                        Get in Touch
                    </h2>
                    <p className="text-gray-600 dark:text-gray-300 mb-8">
                        Have questions, feedback, or partnership ideas? We'd love to hear
                        from you! Reach out using the form or contact us directly.
                    </p>

                    <div className="space-y-5">
                        <div className="flex items-center gap-3">
                            <Mail className="text-blue-600" />
                            <p className="text-gray-700 dark:text-gray-300">
                                support@elearning.com
                            </p>
                        </div>
                        <div className="flex items-center gap-3">
                            <Phone className="text-blue-600" />
                            <p className="text-gray-700 dark:text-gray-300">+91 98765 43210</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin className="text-blue-600" />
                            <p className="text-gray-700 dark:text-gray-300">
                                Bengaluru, Karnataka, India
                            </p>
                        </div>
                    </div>
                </div>

                {/* Right Section - Form */}
                <form
                    onSubmit={handleSubmit}
                    className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-8 space-y-6"
                >
                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-2">
                            Your Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-2">
                            Your Email
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900"
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 dark:text-gray-300 mb-2">
                            Message
                        </label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            required
                            rows="4"
                            className="w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900"
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg flex items-center justify-center gap-2 transition"
                    >
                        <Send size={18} /> Send Message
                    </button>
                </form>
            </div>
        </section>
    );
};

export default ContactPage;
