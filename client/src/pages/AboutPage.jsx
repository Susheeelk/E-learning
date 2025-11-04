import React from "react";
import { Users, BookOpen, Award, Target } from "lucide-react";

const AboutPage = () => {
    return (
        <section className="min-h-screen dark:bg-[#141414] bg-gray-50 py-20 px-6">
            <div className="max-w-6xl mx-auto text-center mb-16">
                <h2 className="text-4xl font-extrabold text-gray-800 dark:text-gray-100 mb-6">
                    About <span className="text-blue-600">E-Learning</span>
                </h2>
                <p className="text-gray-600 dark:text-gray-300 text-lg max-w-3xl mx-auto">
                    We are an online learning platform dedicated to empowering students and
                    professionals through high-quality, affordable education. Our mission is
                    to make learning accessible, engaging, and career-focused for everyone.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-6xl mx-auto">
                {[
                    {
                        icon: <BookOpen size={40} className="text-blue-600" />,
                        title: "Expert-Led Courses",
                        desc: "Learn from industry professionals with hands-on, practical lessons.",
                    },
                    {
                        icon: <Users size={40} className="text-blue-600" />,
                        title: "Community Support",
                        desc: "Join a vibrant learning community and connect with like-minded learners.",
                    },
                    {
                        icon: <Target size={40} className="text-blue-600" />,
                        title: "Career-Focused Learning",
                        desc: "Gain real-world skills that help you land your dream job faster.",
                    },
                    {
                        icon: <Award size={40} className="text-blue-600" />,
                        title: "Certified Courses",
                        desc: "Earn certificates recognized by top companies and institutions.",
                    },
                ].map((feature, index) => (
                    <div
                        key={index}
                        className="bg-white dark:bg-gray-800 rounded-2xl p-8 text-center shadow hover:shadow-lg transition"
                    >
                        <div className="flex justify-center mb-4">{feature.icon}</div>
                        <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100 mb-2">
                            {feature.title}
                        </h3>
                        <p className="text-gray-500 dark:text-gray-400">{feature.desc}</p>
                    </div>
                ))}
            </div>

            <div className="max-w-4xl mx-auto mt-20 text-center">
                <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-100 mb-4">
                    Our Vision
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    We envision a world where quality education is not limited by geography
                    or cost. E-Learning aims to bridge the gap between traditional learning
                    and modern career skills — making education truly global and inclusive.
                </p>
            </div>
        </section>
    );
};

export default AboutPage;
