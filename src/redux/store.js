import { configureStore } from "@reduxjs/toolkit";
import {default as movieReducer} from "./movieSlice"
import {default as bookingReducer} from "./bookingSlice";
import {default as eventReducer} from "./eventsSlice";
import {default as authReducer} from "./authSlice"

 const store = configureStore({
    reducer: {
        movies: movieReducer,
        bookings: bookingReducer,
        events : eventReducer,
        auth: authReducer
    },
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    })
});

export default store