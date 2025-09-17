import { createSlice } from "@reduxjs/toolkit";

const bookingSlice = createSlice({
    name: "booking",
    initialState: {
        currentBooking: null,
        bookingHistory: [],
        total: []
    },
    reducers: {
        currentBooking: (state, action) => {
        const {movie, event, date, time, seats, pricePerSeats, theatre } = action.payload;

        const totalPrice = seats * pricePerSeats
        state.currentBooking = {movie, event, date, time, seats, pricePerSeats, theatre };
        state.total = totalPrice;
        
    },
    bookMarkSaved: (state)=> {
        if (state.currentBooking){
            state.currentBooking.saved = true
        }
    },

    clearBooking: (state) => {
        state.currentBooking = null
        state.total = 0;
    },
    
}
    
})

export const {currentBooking, bookMarkSaved, clearBooking} = bookingSlice.actions;
export default bookingSlice.reducer