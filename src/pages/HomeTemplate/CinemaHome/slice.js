import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "@services/api";

export const fetchCinemaSchedule = createAsyncThunk(
    "home/fetchCinemaSchedule",
    async (__, { rejectWithValue }) => {
        try {
            const result = await api.get("QuanLyRap/LayThongTinLichChieuHeThongRap?maNhom=GP01");
            return result.data.content;
        } catch (error) {
            return rejectWithValue(error);
        }
    }
);

const cinemaSlice = createSlice({
    name: "cinemaSlice",
    initialState: { data: [], loading: false },
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchCinemaSchedule.fulfilled, (state, action) => {
            state.data = action.payload;
            state.loading = false;
        });
    },
});

export default cinemaSlice.reducer;