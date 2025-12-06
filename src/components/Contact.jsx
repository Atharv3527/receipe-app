import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Contact = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission here
        alert("Thank you for your message! We'll get back to you soon.");
        setFormData({
            name: "",
            email: "",
            subject: "",
            message: "",
        });
    };

    return (
        <div className="w-[80%] m-auto mt-[5%] mb-[5%]">
            {/* Hero Section */}
            <div className="text-center mb-16">
                <h1 className="text-7xl font-extrabold text-green-600 mb-5">
                    CONTACT US
                </h1>
                <p className="text-xl text-zinc-600 max-w-3xl m-auto">
                    Have questions, suggestions, or feedback? We'd love to hear
                    from you! Get in touch with us and we'll respond as soon as
                    possible.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
                {/* Contact Information */}
                <div className="space-y-6">
                    <div className="bg-green-100 rounded-lg p-8">
                        <h2 className="text-3xl font-bold text-green-600 mb-6">
                            Get in Touch
                        </h2>
                        <p className="text-lg text-zinc-700 mb-8">
                            We're here to help! Whether you have a question about
                            recipes, need technical support, or want to share your
                            feedback, don't hesitate to reach out.
                        </p>

                        <div className="space-y-5">
                            <div className="flex items-start gap-4">
                                <div className="text-3xl">📧</div>
                                <div>
                                    <h3 className="text-xl font-bold text-green-600 mb-1">
                                        Email
                                    </h3>
                                    <p className="text-zinc-600">
                                        support@recipeapp.com
                                    </p>
                                    <p className="text-zinc-600">
                                        info@recipeapp.com
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="text-3xl">📱</div>
                                <div>
                                    <h3 className="text-xl font-bold text-green-600 mb-1">
                                        Phone
                                    </h3>
                                    <p className="text-zinc-600">
                                        +1 (555) 123-4567
                                    </p>
                                    <p className="text-zinc-400 text-sm">
                                        Mon-Fri, 9:00 AM - 6:00 PM
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="text-3xl">📍</div>
                                <div>
                                    <h3 className="text-xl font-bold text-green-600 mb-1">
                                        Address
                                    </h3>
                                    <p className="text-zinc-600">
                                        123 Recipe Street
                                        <br />
                                        Food City, FC 12345
                                        <br />
                                        United States
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                </div>

                {/* Contact Form */}
                <div className="bg-white border-2 border-green-200 rounded-lg p-8">
                    <h2 className="text-3xl font-bold text-green-600 mb-6">
                        Send us a Message
                    </h2>
                    <form onSubmit={handleSubmit} className="space-y-5">
                        <div>
                            <label
                                htmlFor="name"
                                className="block text-sm font-semibold text-zinc-700 mb-2"
                            >
                                Your Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500"
                                placeholder="Enter your name"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="block text-sm font-semibold text-zinc-700 mb-2"
                            >
                                Your Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500"
                                placeholder="Enter your email"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="subject"
                                className="block text-sm font-semibold text-zinc-700 mb-2"
                            >
                                Subject
                            </label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500"
                                placeholder="What's this about?"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="message"
                                className="block text-sm font-semibold text-zinc-700 mb-2"
                            >
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="6"
                                className="w-full px-4 py-3 border-2 border-green-200 rounded-lg focus:outline-none focus:border-green-500 resize-none"
                                placeholder="Tell us what's on your mind..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full rounded-md text-md bg-green-600 text-white py-3 px-8 hover:bg-green-700 duration-200 font-semibold"
                        >
                            Send Message &nbsp; &#8594;
                        </button>
                    </form>
                </div>
            </div>

            {/* Response Time Info */}
            <div className="bg-green-100 rounded-lg p-8 mb-10">
                <div className="flex items-center gap-4 mb-4">
                    <div className="text-4xl">⏱️</div>
                    <div>
                        <h2 className="text-2xl font-bold text-green-600">
                            Response Time
                        </h2>
                        <p className="text-zinc-600">
                            We typically respond within 24-48 hours during business
                            days. For urgent matters, please call us directly.
                        </p>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-green-50 rounded-lg p-10">
                <h2 className="text-4xl font-bold text-green-600 mb-5">
                    Explore More
                </h2>
                <p className="text-lg text-zinc-600 mb-8">
                    While you're here, why not check out our amazing recipes?
                </p>
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => navigate("/recipes")}
                        className="rounded-md text-md bg-green-600 text-white py-3 px-8 hover:bg-green-700 duration-200"
                    >
                        Browse Recipes &nbsp; &#8594;
                    </button>
                    <button
                        onClick={() => navigate("/about")}
                        className="rounded-md text-md bg-white text-green-600 border-2 border-green-600 py-3 px-8 hover:bg-green-50 duration-200"
                    >
                        Learn More About Us &nbsp; ℹ️
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Contact;
