import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { asyncgetrecipies } from "../store/actions/recipeActions";
import { setFavorites } from "../store/reducers/recipeSlice";

const Details = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const params = useParams();
    const { recipes, favorites } = useSelector((state) => state.recipeReducer);
    const recipe = recipes.find((r) => r.id == params.id);
    const isFavorite = recipe
        ? favorites.some((f) => f.id === recipe.id)
        : false;

    const DeleteHandler = () => {
        const remainingRecipes = recipes.filter((r) => r.id != params.id);
        const remainingFavorites = favorites.filter((f) => f.id != params.id);

        localStorage.setItem("recipes", JSON.stringify(remainingRecipes));
        localStorage.setItem("favorites", JSON.stringify(remainingFavorites));

        dispatch(setFavorites(remainingFavorites));
        dispatch(asyncgetrecipies());
        toast.success("Recipe Deleted Successfully!");

        navigate("/recipes");
    };

    const handleFavorite = () => {
        if (!recipe) return;
        if (isFavorite) return;
        const updated = [...favorites, recipe];
        localStorage.setItem("favorites", JSON.stringify(updated));
        dispatch(setFavorites(updated));
        toast.success("Added to favorites!");
    };

    const handleRemoveFavorite = () => {
        if (!recipe) return;
        const updated = favorites.filter((f) => f.id !== recipe.id);
        localStorage.setItem("favorites", JSON.stringify(updated));
        dispatch(setFavorites(updated));
        toast.info("Removed from favorites");
    };

    return recipe ? (
        <div className="w-[80%] m-auto p-5">
            <Link to="/recipes" className="text-3xl ri-arrow-left-line"></Link>
            <div className="details w-full flex h-[75vh] mt-3">
                <div className="dets w-[50%] p-[3%] shadow">
                    <img className="" src={recipe.image} alt="" />
                    <h1 className="text-xl mb-5 mt-[10%] text-center">
                        {recipe.title}
                    </h1>
                    <p className="text-zinc-400">{recipe.description}</p>
                    <div className="flex justify-between py-10 px-5">
                        <Link
                            to={`/update-recipe/${params.id}`}
                            className="text-blue-400 border-blue-400 border py-2 px-5"
                        >
                            Update
                        </Link>
                        <button
                            onClick={DeleteHandler}
                            className="text-red-400 border-red-400 border py-2 px-5"
                        >
                            Delete
                        </button>
                    </div>
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={handleFavorite}
                            disabled={isFavorite}
                            className={`px-5 py-2 rounded-md border duration-150 ${
                                isFavorite
                                    ? "border-green-200 bg-green-50 text-green-600 cursor-not-allowed"
                                    : "border-green-500 text-green-700 hover:bg-green-50"
                            }`}
                        >
                            {isFavorite ? "In favorites" : "Add to favorites"}
                        </button>
                        {isFavorite && (
                            <button
                                onClick={handleRemoveFavorite}
                                className="px-5 py-2 rounded-md border border-red-400 text-red-500 hover:bg-red-50 duration-150"
                            >
                                Remove
                            </button>
                        )}
                    </div>
                </div>
                <div className="desc w-[50%] px-[5%] py-[3%] overflow-auto">
                    <h1 className="text-3xl border-b border-green-600 text-green-600">
                        Ingredients
                    </h1>
                    <ul className="text-zinc-600 list-disc  p-3 ">
                        {recipe.ingredients.split(",").map((d, i) => (
                            <li className="list-item text-sm  mb-2" key={i}>
                                {d}
                            </li>
                        ))}
                    </ul>
                    <h1 className="text-3xl border-b border-green-600 text-green-600">
                        Instructions
                    </h1>
                    <ul className="text-zinc-600 list-decimal  p-3 ">
                        {recipe.instructions.split(".").map((d, i) => (
                            <li className="list-item text-sm  mb-2" key={i}>
                                {d}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    ) : (
        <h1 className="w-full text-center text-4xl text-green-600 mt-10">
            Loading Recipe...
        </h1>
    );
};

export default Details;
