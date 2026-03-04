import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchCampersApi } from "../services/api";

// Async thunk
export const fetchCampers = createAsyncThunk(
  "campers/fetchCampers",
  async (params, thunkAPI) => {
    try {
      const data = await fetchCampersApi(params);
      return data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const campersSlice = createSlice({
  name: "campers",
  initialState: {
    campers: [],
    total: 0,
    isLoading: false,
    error: null,
    page: 1,
    limit: 4,
  },
  reducers: {
    resetCampers(state) {
      state.campers = [];
      state.page = 1;
    },
    incrementPage(state) {
      state.page += 1;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCampers.pending, (state) => {
        state.isLoading = true;
      })
     .addCase(fetchCampers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.total = action.payload.total;
        state.campers = [...state.campers, ...action.payload.items];
      })
      .addCase(fetchCampers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { resetCampers, incrementPage } = campersSlice.actions;
export default campersSlice.reducer;