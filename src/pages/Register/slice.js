import {createSlice, createAsyncThunk} from "@reduxjs/toolkit"; 
import api from "../../../services/api";
const initialState = {
    loading: false,
    error: null,
    user: null,
};
export const registerUser = createAsyncThunk("register/registerUser", async (user,{rejectWithValue}) => {
    try {
        const response = await api.post("QuanLyNguoiDung/DangKy", user);
        return response.data.content;
    } catch (error) {
        return rejectWithValue(error.response.data);
    }
},);

const registerSlice = createSlice({
    name: "register",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(registerUser.pending, (state) => {
            state.loading = true;
            state.data = null;
            state.error = null;
        })
        .addCase(registerUser.fulfilled, (state, action) => {
            state.loading = false;
            state.data = action.payload;
            state.error = null;
        })
        .addCase(registerUser.rejected, (state, action) => {
            state.loading = false;
            state.data = null;
            state.error = action.payload;
        });

    }
    
});
export default registerSlice.reducer;