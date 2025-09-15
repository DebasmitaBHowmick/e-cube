import { createSlice } from "@reduxjs/toolkit";

const bookingSlice = createSlice({
    name: "booking",
    initialState: {
        currentBooking: null,
        bookingHistory: []
    },
    reducers: {
        currentBooking: (state, action) => {
        state.currentBooking = action.payload;
        state.bookingHistory.push(action.payload)
    },
    clearBooking: (state) => {
        state.currentBooking = null
    }
}
    
})

export const {currentBooking, clearBooking} = bookingSlice.actions;
export default bookingSlice.reducer