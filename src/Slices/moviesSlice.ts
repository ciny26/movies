import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

const options = {
  method: "GET",
  headers: {
    accept: "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJmMjhhOTk2MzQ4MWU2NzFlZWIwYmE1YjFjODg3NTg2NiIsIm5iZiI6MTc1OTg4NDM4NS4wMzMsInN1YiI6IjY4ZTViNDYxOTAzM2FmMzhlYTg5ZmU4MiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.f_H0jTuuFc0UGzeX1b7oILrYQjCvQWNWYW6CjhmhGBE",
  },
};

const fetchMovies = createAsyncThunk("movies/fetch", async (page) => {
  const res = await fetch(
    `https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=${page}&sort_by=popularity.desc`,
    options
  );
  return res.json();
});

export const moviesSlice = createSlice({
  name: "movies",
  initialState: { data: [], error: false, loading: true },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state) => {
        (state.error = false), (state.loading = true);
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        (state.error = false),
          (state.loading = false),
          (state.data = action.payload);
      })
      .addCase(fetchMovies.rejected, (state) => {
        state.error = true;
      });
  },
});
