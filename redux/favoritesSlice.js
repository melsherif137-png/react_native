import { createSlice } from "@reduxjs/toolkit";

const favoritesSlice = createSlice({
  name: "favorites",
  initialState: {
    favoriteItems: [],
  },
  reducers: {
    toggleFavorite: (state, action) => {
      const movie = action.payload;
      if (!movie || !movie.id) return;

      const exists = state.favoriteItems.find((item) => item.id === movie.id);

      if (exists) {
        state.favoriteItems = state.favoriteItems.filter(
          (item) => item.id !== movie.id,
        );
      } else {
        state.favoriteItems.push(movie);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
