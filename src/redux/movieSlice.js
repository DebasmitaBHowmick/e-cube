import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../Firebase/config";


// Async Thunks (for API calls) from "fireStore"
export const fetchLatestMovies = createAsyncThunk("movies/fetchLatestMovies",
    async (_, {rejectWithValue}) => {
        try {
            const snapshot = await getDocs(collection(db, "latestMovies"));
            const movies = snapshot.docs.map((doc) => ({id: doc.id, ...doc.data()}));
            return movies
        } catch (error) {
            return rejectWithValue(error.message)
        }
            
    }
)

export const fetchUpcomingMovies = createAsyncThunk("movies/fetchUpcomingMovies",
   async (_, {rejectWithValue}) => {
    try {
        const snapshot = await getDocs(collection(db, "upcomingMovies"));
        const upcomingMovies = snapshot.docs.map((document)=> ({id: document.id, ...document.data()}));
        return upcomingMovies;
    } catch (error) {
         return rejectWithValue(error.message)
    }
   }
       
);

const movieSlice = createSlice({
    name: "movies",
    initialState: {
        latest: [],
        upcoming: [],
        status: "idle", // idle | loading | succeeded | failed
         error: null,
    },

    reducers: {},
    extraReducers: (builder)=>{
        builder.addCase(fetchLatestMovies.pending, (state) => {
            state.status = "loading"
        })
        builder.addCase(fetchLatestMovies.fulfilled,(state, action) => {
            state.status= "succeeded";
            state.latest = action.payload
        })

        builder.addCase(fetchLatestMovies.rejected, (state, action) => {
            state.status = "failed";
            state.error = action.error.message
        })

        //upcoming movies
        builder.addCase(fetchUpcomingMovies.pending, (state)=> {
            state.status = "loading"
        });
        builder.addCase(fetchUpcomingMovies.fulfilled,(state, action)=> {
            state.status = "succeeded";
            state.upcoming = action.payload
        });
        builder.addCase(fetchUpcomingMovies.rejected,(state, action) => {
            state.status = "failed";
            state.upcoming = action.error.message
        })
    }
});

export default movieSlice.reducer