import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getDocs, collection } from "firebase/firestore";
import { db } from "../Firebase/config";

export const fetchEvents= createAsyncThunk("events/fetchEvents", 
    async (_, {rejectWithValue}) => {
        try {
            const snapshot = await getDocs(collection(db, "events"))
            const events = snapshot.docs.map((event) => ({id: event.id, ...event.data()}));
            return events
        } catch (error) {
            rejectWithValue(error.message)
        }
    }
);

const eventSlice = createSlice(
    {
        name : "events",
        initialState: {
            latest: [],
            status: "idle", // idle | loading | succeeded | failed
            error: null,
        },
        extraReducers: (builder)=> {
            builder.addCase(fetchEvents.pending, (state)=> {
                state.status = "loading"
            })

            builder.addCase(fetchEvents.fulfilled, (state, action) => {
                state.status = "succeeded";
                state.latest = action.payload
            })

            builder.addCase(fetchEvents.rejected, (state, action)=> {
                state.status = "failed";
                state.error = action.error.message
            })
        }
    }   )
export default eventSlice.reducer