import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    recipes: [],
    favorites: [],
};

export const counterSlice = createSlice({
    name: "counter",
    initialState,
    reducers: {
        addrecipe: (state, action) => {
            state.recipes = action.payload;
        },
        setFavorites: (state, action) => {
            state.favorites = action.payload;
        },
    },
});

export const { addrecipe, setFavorites } = counterSlice.actions;

export default counterSlice.reducer;
