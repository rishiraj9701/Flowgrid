import { createSlice } from "@reduxjs/toolkit";

/**
 * Locked UI Theme Slice
 * FlowGrid appearance is locked consistently to its sky-to-paper visual language.
 */
const initialState = {
    theme: "light",
};

const themeSlice = createSlice({
    name: "theme",
    initialState,
    reducers: {
        toggleTheme: (state) => {
            state.theme = "light";
            document.documentElement.classList.remove("dark");
        },
        setTheme: (state) => {
            state.theme = "light";
            document.documentElement.classList.remove("dark");
        },
        loadTheme: (state) => {
            state.theme = "light";
            document.documentElement.classList.remove("dark");
        },
    },
});

export const { toggleTheme, setTheme, loadTheme } = themeSlice.actions;
export default themeSlice.reducer;
