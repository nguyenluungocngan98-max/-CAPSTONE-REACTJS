import { configureStore } from "@reduxjs/toolkit";
import homeReducer from "./../pages/HomeTemplate/Home/slice";
import cinemaReducer from "./../pages/HomeTemplate/CinemaHome/slice";
import detailMovieReducer from "./../pages/HomeTemplate/Detail/slice";
import authReducer from "./../pages/AdminTemplate/Auth/slice";
import addUserReducer from "./../pages/AdminTemplate/AddUser/slice";
import listTicketReducer from "./../pages/HomeTemplate/Checkout/slice";
import registerReducer from "./../pages/HomeTemplate/Register/slice";
const store = configureStore({
  reducer: {
    // combine reducers here
    homeReducer,
    cinemaReducer,
    detailMovieReducer,
    authReducer,
    addUserReducer,
    listTicketReducer,
    registerReducer,
  },
});

export default store;

