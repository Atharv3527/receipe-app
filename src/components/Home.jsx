import React from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setFavorites } from "../store/reducers/recipeSlice";

const Home = () => {
    const dispatch = useDispatch();
    const { favorites } = useSelector((state) => state.recipeReducer);

    const removeFavorite = (id) => {
        const updated = favorites.filter((f) => f.id !== id);
        localStorage.setItem("favorites", JSON.stringify(updated));
        dispatch(setFavorites(updated));
    };

    return (
        <div className="w-full flex flex-col gap-8">
            <div className="flex justify-between items-center h-[60vh]">
                <div className="left w-1/2 ">
                    <h1 className="text-7xl font-extrabold text-green-600">
                        Cook, Share, and Discover
                    </h1>
                    <p className="text-zinc-400 mt-5 mb-10">
                        Your personal cookbook for simple, flavorful dishes.
                        Browse curated recipes, open detailed steps, and manage
                        your own creations without losing track of ingredients
                        or prep time.
                    </p>
                    <Link
                        to="/recipes"
                        className="inline-block bg-green-600 text-white py-2 px-5 hover:bg-green-700 duration-200"
                    >
                        Explore recipes &nbsp; &#8594;
                    </Link>
                </div>
                <img
                    className="w-1/2"
                    src="https://www.pngall.com/wp-content/uploads/8/Cooking-Recipe-PNG-Clipart.png"
                    alt="Chef holding a pan with fresh ingredients"
                />
            </div>

            <div className="rounded-xl border border-green-100 bg-green-50 p-6">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <h2 className="text-2xl font-semibold text-green-700">
                            Your favorites
                        </h2>
                        <p className="text-sm text-green-700/80">
                            Saved recipes stay here for quick access.
                        </p>
                    </div>
                    <Link
                        to="/recipes"
                        className="text-green-700 border border-green-200 px-4 py-2 rounded-md hover:bg-white duration-150"
                    >
                        Browse recipes
                    </Link>
                </div>

                {favorites.length === 0 ? (
                    <p className="text-green-700/80">
                        No favorites yet. Add some from the recipes list.
                    </p>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {favorites.map((fav) => (
                            <div
                                key={fav.id}
                                className="flex items-center gap-4 rounded-lg bg-white p-4 shadow-sm border border-green-100"
                            >
                                <img
                                    src={fav.image}
                                    alt={fav.title}
                                    className="w-16 h-16 object-cover rounded-md"
                                />
                                <div className="flex-1">
                                    <p className="font-semibold text-green-800">
                                        {fav.title}
                                    </p>
                                    <p className="text-sm text-green-700/80 truncate">
                                        {fav.description}
                                    </p>
                                </div>
                                <div className="flex flex-col gap-2">
                                    <Link
                                        to={`/recipes/${fav.id}`}
                                        className="text-green-700 text-sm hover:underline"
                                    >
                                        Open
                                    </Link>
                                    <button
                                        onClick={() => removeFavorite(fav.id)}
                                        className="text-sm text-red-500 hover:text-red-600"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
