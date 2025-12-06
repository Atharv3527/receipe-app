import React from "react";
import { useNavigate } from "react-router-dom";

const About = () => {
    const navigate = useNavigate();

    return (
        <div className="w-[80%] m-auto mt-[5%] mb-[5%]">
            {/* Hero Section */}
            <div className="text-center mb-16">
                <h1 className="text-7xl font-extrabold text-green-600 mb-5">
                    ABOUT US
                </h1>
                <p className="text-xl text-zinc-600 max-w-3xl m-auto">
                    Welcome to our recipe platform! We're passionate about bringing
                    delicious, simple, and tasty recipes to your kitchen.
                </p>
            </div>

            {/* Mission Section */}
            <div className="bg-green-100 rounded-lg p-10 mb-10">
                <h2 className="text-4xl font-bold text-green-600 mb-5">
                    Our Mission
                </h2>
                <p className="text-lg text-zinc-700 leading-relaxed">
                    Our mission is to make cooking accessible, enjoyable, and
                    stress-free for everyone. We believe that great food brings
                    people together and creates lasting memories. Whether you're a
                    seasoned chef or a kitchen beginner, we provide simple, clear,
                    and delicious recipes that anyone can follow.
                </p>
            </div>

            {/* Features Section */}
            <div className="mb-10">
                <h2 className="text-4xl font-bold text-green-600 mb-8 text-center">
                    What We Offer
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white border-2 border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                        <div className="text-4xl mb-4">📝</div>
                        <h3 className="text-2xl font-bold text-green-600 mb-3">
                            Easy Recipes
                        </h3>
                        <p className="text-zinc-600">
                            Step-by-step instructions that are easy to follow,
                            even for beginners.
                        </p>
                    </div>
                    <div className="bg-white border-2 border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                        <div className="text-4xl mb-4">➕</div>
                        <h3 className="text-2xl font-bold text-green-600 mb-3">
                            Create & Share
                        </h3>
                        <p className="text-zinc-600">
                            Share your favorite recipes with the community and
                            discover new ones.
                        </p>
                    </div>
                    <div className="bg-white border-2 border-green-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
                        <div className="text-4xl mb-4">✏️</div>
                        <h3 className="text-2xl font-bold text-green-600 mb-3">
                            Edit & Update
                        </h3>
                        <p className="text-zinc-600">
                            Easily update your recipes and keep them organized
                            in one place.
                        </p>
                    </div>
                </div>
            </div>

            {/* Values Section */}
            <div className="bg-green-50 rounded-lg p-10 mb-10">
                <h2 className="text-4xl font-bold text-green-600 mb-8 text-center">
                    Our Values
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex items-start gap-4">
                        <div className="text-3xl">🌱</div>
                        <div>
                            <h3 className="text-xl font-bold text-green-600 mb-2">
                                Simplicity
                            </h3>
                            <p className="text-zinc-600">
                                We believe in keeping things simple. No complicated
                                techniques, just straightforward cooking.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="text-3xl">❤️</div>
                        <div>
                            <h3 className="text-xl font-bold text-green-600 mb-2">
                                Passion
                            </h3>
                            <p className="text-zinc-600">
                                We're passionate about food and helping others
                                discover the joy of cooking.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="text-3xl">🤝</div>
                        <div>
                            <h3 className="text-xl font-bold text-green-600 mb-2">
                                Community
                            </h3>
                            <p className="text-zinc-600">
                                Building a community of food lovers who share
                                recipes and cooking experiences.
                            </p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <div className="text-3xl">✨</div>
                        <div>
                            <h3 className="text-xl font-bold text-green-600 mb-2">
                                Quality
                            </h3>
                            <p className="text-zinc-600">
                                Every recipe is carefully curated to ensure
                                delicious results every time.
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="text-center bg-green-100 rounded-lg p-10">
                <h2 className="text-4xl font-bold text-green-600 mb-5">
                    Ready to Start Cooking?
                </h2>
                <p className="text-lg text-zinc-600 mb-8">
                    Explore our collection of recipes or share your own!
                </p>
                <div className="flex gap-4 justify-center">
                    <button
                        onClick={() => navigate("/recipes")}
                        className="rounded-md text-md bg-green-600 text-white py-3 px-8 hover:bg-green-700 duration-200"
                    >
                        Browse Recipes &nbsp; &#8594;
                    </button>
                    <button
                        onClick={() => navigate("/create-recipe")}
                        className="rounded-md text-md bg-white text-green-600 border-2 border-green-600 py-3 px-8 hover:bg-green-50 duration-200"
                    >
                        Create Recipe &nbsp; ➕
                    </button>
                </div>
            </div>
        </div>
    );
};

export default About;
