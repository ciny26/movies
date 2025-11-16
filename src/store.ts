import { configureStore } from "@reduxjs/toolkit";
import { moviesSlice } from "./Slices/moviesSlice";

const storeMovies = configureStore({
  reducer: {
    movies: moviesSlice.reducer,
  },
});

export default storeMovies;
