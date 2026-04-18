import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "./../../../services/api";

const initialState = {
    loading: false,
    data: null,
    error: null,
};

export const fetchListTicket = createAsyncThunk(
    "listTicket/fetchListTicket",
    async (id, { rejectWithValue }) => {
        try {
            const [resultTickets] = await Promise.all([
                api.get(`QuanLyDatVe/LayDanhSachPhongVe?MaLichChieu=${id}`)
            ]);

            const result = {
                ticket: resultTickets.data.content,
            }

            return result;

        } catch (error) {
            return rejectWithValue(error);
        }
    },
);

const listTicketSlice = createSlice({
    name: "listTicketSlice",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(fetchListTicket.pending, (state) => {
            state.loading = true;
            state.data = null;
            state.error = null;
        });
        builder.addCase(fetchListTicket.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload;
            state.error = null;
        });
        builder.addCase(fetchListTicket.rejected, (state, action) => {
            state.loading = false;
            state.data = null;
            state.error = action.payload;
        });
    }
})

export default listTicketSlice.reducer;