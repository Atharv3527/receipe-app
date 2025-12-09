import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setFavorites } from "../store/reducers/recipeSlice";

const Card = (props) => {
    const { id, title, image, description, instructions, ingredients } =
        props.recipe;
    const dispatch = useDispatch();
    const { favorites } = useSelector((state) => state.recipeReducer);

    const isFavorite = favorites.some((f) => f.id === id);

    const handleFavorite = (e) => {
        e.stopPropagation();
        e.preventDefault();
        if (isFavorite) return;
        const updated = [...favorites, props.recipe];
        localStorage.setItem("favorites", JSON.stringify(updated));
        dispatch(setFavorites(updated));
    };

    return (
        <div className="mr-[3.3%] mb-[3%] text-center w-[30%] p-5 shadow-[10px_10px_15px_0px_rgba(0,0,0,0.1)] hover:scale-[1.02] duration-200 border border-transparent hover:border-green-200">
            <Link to={`/recipes/${id}`} className="block">
                <img className="w-[80%] m-auto" src={image} alt={title} />
                <h1 className="mt-5 mb-3 text-xl text-semibold">{title}</h1>
                <p>{description.slice(0, 100)}...</p>
                <div className="flex justify-between text-zinc-400 mt-5 ">
                    <p className="text-center ">
                        <i className="ri-timer-line"></i>
                        <br />
                        <span className="text-sm">20min</span>
                    </p>
                    <p className="text-center">
                        <i className="ri-thumb-up-line"></i>
                        <br />
                        <span className="text-sm">Easy</span>
                    </p>
                    <p className="text-center">
                        <i className="ri-share-line"></i>
                        <br />
                        <span className="text-sm">Share</span>
                    </p>
                </div>
            </Link>
            <button
                onClick={handleFavorite}
                disabled={isFavorite}
                className={`mt-4 w-full py-2 px-3 rounded-md border duration-150 ${
                    isFavorite
                        ? "border-green-200 bg-green-50 text-green-600 cursor-not-allowed"
                        : "border-green-500 text-green-700 hover:bg-green-50"
                }`}
            >
                {isFavorite ? "In favorites" : "Add to favorites"}
            </button>
        </div>
    );
};

export default Card;
