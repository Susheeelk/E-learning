import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Facebook, Twitter, Linkedin, Instagram, School, Send } from "lucide-react";
import FeedbackModal from "./FeedbackModel";

const Footer = () => {
    const [showFeedback, setShowFeedback] = useState(false);
    return (
        <footer className="bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 py-10 px-6 border-t border-gray-200 dark:border-gray-800">
            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* ---------------- Left Section: Logo + Description ---------------- */}
                <div className="space-y-4 text-center md:text-left">
                    <div className="flex items-center justify-center md:justify-start gap-2">
                        <School size={30} className="text-blue-600 dark:text-blue-400" />
                        <Link to="/" className="text-2xl font-bold text-gray-900 dark:text-white">
                            E-Learning
                        </Link>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                        Empower your learning journey with world-class online courses, expert mentors,
                        and a community that helps you grow every day.
                    </p>

                    {/* Social Icons */}
                    <div className="flex justify-center md:justify-start gap-4 mt-4">
                        {[Facebook, Twitter, Linkedin, Instagram].map((Icon, i) => (
                            <Link
                                key={i}
                                to="#"
                                aria-label={Icon.name}
                                className="p-2 rounded-full bg-gray-200 dark:bg-gray-800 hover:bg-blue-600 dark:hover:bg-blue-500 hover:text-white transition"
                            >
                                <Icon size={18} />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* ---------------- Middle Section: Quick Links ---------------- */}
                <div className="text-center md:text-left">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li>
                            <Link to="/" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link to="/courses" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                                Courses
                            </Link>
                        </li>
                        <li>
                            <Link to="/about" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                                About Us
                            </Link>
                        </li>
                        <li>
                            <Link to="/contact" className="hover:text-blue-600 dark:hover:text-blue-400 transition">
                                Contact
                            </Link>
                        </li>
                        <li onClick={() => setShowFeedback(true)} className="cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition">
                            Feedback
                        </li>
                    </ul>
                </div>
                {/* Feedback Modal */}
                <FeedbackModal open={showFeedback} onClose={() => setShowFeedback(false)} />
                {/* ---------------- Right Section: Newsletter ---------------- */}
                <div className="text-center md:text-left">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                        Subscribe to our Newsletter
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                        Stay updated with the latest courses, news, and learning tips.
                    </p>
                    <form className="flex items-center justify-center md:justify-start gap-2">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full px-3 py-2 rounded-md border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                        <button
                            type="submit"
                            className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-md transition"
                        >
                            <Send size={18} />
                        </button>
                    </form>
                </div>
            </div>

            {/* ---------------- Bottom Section ---------------- */}
            <div className="border-t border-gray-300 dark:border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500 dark:text-gray-400">
                © {new Date().getFullYear()}{" "}
                <Link to="/" className="font-semibold text-gray-800 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition">
                    E-Learning
                </Link>
                . All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
