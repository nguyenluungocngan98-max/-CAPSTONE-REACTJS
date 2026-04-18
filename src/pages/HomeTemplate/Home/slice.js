import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@services/api";

const initialState = {
  banners: [],
  cinemas: [],
  loading: false,
  data: null,
  error: null,
};

export const fetchData = createAsyncThunk(
  "homeMovie/fetchData",
  async (__, { rejectWithValue }) => {
    try {
      const result = await api.get("QuanLyPhim/LayDanhSachPhim?maNhom=GP01");
      return result.data.content;
    } catch (error) {
      return rejectWithValue(error);
    }
  },
);
export const fetchBanner = createAsyncThunk(
  "homeMovie/fetchBanner",
  async (__, { rejectWithValue }) => {
    try {
      const result = await api.get("QuanLyPhim/LayDanhSachBanner");
      return result.data.content;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);
export const fetchCinemaData = createAsyncThunk(
  "homeMovie/fetchCinemaData",
  async (__, { rejectWithValue }) => {
    try {
      const result = await api.get("QuanLyRap/LayThongTinLichChieuHeThongRap?maNhom=GP01");
      return result.data.content;
    } catch (error) {
      return rejectWithValue(error);
    }
  }
);

const homeSlice = createSlice({
  name: "homeSlice",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder.addCase(fetchData.pending, (state) => {
      state.loading = true;
      state.data = null;
      state.error = null;
    });
    builder.addCase(fetchData.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
      state.error = null;
    });
    builder.addCase(fetchData.rejected, (state, action) => {
      state.loading = false;
      state.data = null;
      state.error = action.payload;
    });
    builder.addCase(fetchBanner.fulfilled, (state, action) => {
      state.banners = action.payload;
    });
    builder.addCase(fetchCinemaData.fulfilled, (state, action) => {
      state.cinemas = action.payload;
    });
  },
});

export default homeSlice.reducer;
