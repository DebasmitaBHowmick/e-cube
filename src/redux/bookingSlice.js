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
        const {movie = null,
            event = null,
            date = null,
            time = null,
            selectedSeats = [],
            totalPrice = 0,
            theatre = null, } = action.payload;

        //const totalPrice = seats * selectedSeats
        state.currentBooking = {movie, event, date, time, selectedSeats, totalPrice, theatre };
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