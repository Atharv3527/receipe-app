import React from "react";

const Footer = () => {
    return (
        <div className="w-[80%] m-auto  p-10">
            <h2 className="text-green-600 text-center">Features</h2>
            <h1 className="text-2xl font-bold text-center">
                OUR AWESOME SERVICES
            </h1>

            <div className="features flex flex-wrap justify-between mt-[5%]">
                <div className="w-[40%] flex items-center">
                    <i className="text-[10vh] ri-restaurant-line mr-5"></i>
                    <div className="">
                        <h1 className="text-xl">Quality Food</h1>
                        <p className="text-sm text-zinc-400">
                            Chef-tested dishes curated for weeknights and
                            weekends, so every plate stays fresh and flavorful.
                        </p>
                    </div>
                </div>

                <div className="w-[40%] flex items-center">
                    <i className="text-[10vh] ri-graduation-cap-line mr-5"></i>
                    <div className="">
                        <h1 className="text-xl">Cook like a Chef</h1>
                        <p className="text-sm text-zinc-400">
                            Step-by-step methods, timers, and tips that help you
                            nail restaurant-style results at home.
                        </p>
                    </div>
                </div>
                <div className="w-[40%] flex items-center">
                    <i className="text-[10vh] ri-bread-line mr-5"></i>
                    <div className="">
                        <h1 className="text-xl">Ingredients</h1>

                        <p className="text-sm text-zinc-400">
                            Clear ingredient lists with quantities, swaps, and
                            notes so you never guess mid-cook.
                        </p>
                    </div>
                </div>
                <div className="w-[40%] flex items-center">
                    <i className="text-[10vh] ri-presentation-line mr-5"></i>
                    <div className="">
                        <h1 className="text-xl">Easy Recipe</h1>
                        <p className="text-sm text-zinc-400">
                            Quick filters for prep time and difficulty keep
                            weekday cooking simple and fun.
                        </p>
                    </div>
                </div>
                <div className="w-[40%] flex items-center">
                    <i className="text-[10vh] ri-temp-hot-line mr-5"></i>
                    <div className="">
                        <h1 className="text-xl">Serve Hot</h1>
                        <p className="text-sm text-zinc-400">
                            Finish strong with plating cues and serving temps
                            so every recipe lands at its best.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
