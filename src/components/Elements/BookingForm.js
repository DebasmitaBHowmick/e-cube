import UseTitle from './../../hooks/UseTitle';
import {  useState} from "react"
import { useDispatch, useSelector} from "react-redux";
import { currentBooking } from "../../redux/bookingSlice";
import { useNavigate } from "react-router-dom";
import { useLocation } from 'react-router-dom';
import {default as handleLogin} from "../Layout/Header"
import { toast } from 'react-toastify';

const BookingForm = () => {
const location = useLocation();
const movie = location?.state?.movie;

UseTitle("Booking");
const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

const [time, setTime] = useState("8:00 AM");
const [seats, setSeats] = useState(1);
const [open, setOpen] = useState(false)
const [theatre, setTheatre] = useState("PVR")
const dispatch = useDispatch();
const navigate = useNavigate();

const {user} = useSelector(state => state.auth)


const total = seats * (movie?.price || 0);

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    
    if (!user) {
    const confirmLogin = window.confirm("Please log in to continue booking. Log in now?");
    if (confirmLogin) {
      toast.info("Opening Google sign-in…");
       handleLogin(); 
      
    }
    return; // Stop further booking logic if not already logged in
  }

  // If user is logged in, proceed with booking
  const bookingMovieDetails = {
    type: "movie",
    movie: movie.name,
    date,
    time,
    seats,
    theatre,
    total,
    PricePerSeats : movie.price
  };

  dispatch(currentBooking(bookingMovieDetails));

  toast.success("Proceed to confirm your payment");

  navigate("/movie-pay", {state: {booking: bookingMovieDetails}});
  } catch (error) {
    toast.error("Something went wrong. Please try again", error.message)
  }
};


const handleSeats = (n)=> {
  setSeats(n);
  setOpen(false)
}

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-slate-800">
      <form onSubmit={handleSubmit} className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md">
        
          <h3 className="text-3xl font-bold text-center text-blue-600 mb-8">Book your Tickets for: {movie.name} </h3>
    <div className="mb-4">
      <label className="block text-gray-700 font-medium mb-2">Date</label>
    <input type= "date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"></input>
    </div>
    <div className="mb-6">
      <label className="block text-gray-700 font-medium mb-2">Theatre near Me: </label>
      <select onChange={(e)=> setTheatre(e.target.value)} value={theatre} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
        <option>PVR</option>
        <option>Cinepolis</option>
        <option>IMAX 2D/3D</option>
        <option>CineMax</option>
        <option>INOX</option>
        <option>Carnival Cinema</option>
      </select>
    </div>
    <div className="mb-6">
      <label className="block text-white bg-gradient-to-r from-blue-500 via-blue-600 to-blue-700 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Time: </label>
    <select value={time} onChange={(e)=> setTime(e.target.value)}>
      <option>8:00 AM</option>
      <option>10:00 AM</option>
        <option>1:00 PM</option>
        <option>4:00 PM</option>
        <option>7:00 PM</option>
        <option>10:00 PM</option>     
    </select>
    </div>
  
<button onClick= {() => setOpen(!open)}id="dropdownHoverButton" data-dropdown-toggle="dropdownHover" data-dropdown-trigger="hover" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800" type="button">Seats: {seats} <svg className="w-2.5 h-2.5 ms-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 10 6">
<path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m1 1 4 4 4-4"/>
</svg>
</button>
{open && (
        <div
          id="dropdownHover" className="absolute mt-2 z-10 bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-44 dark:bg-gray-700">
          <ul className="py-2 text-sm text-gray-700 dark:text-gray-200"
            aria-labelledby="dropdownHoverButton">
            {[1, 2, 3, 4, 5, 6, 7, 8,9,10].map((n) => (
              <li key={n}
                onClick={() => handleSeats(n)} className="block px-4 py-2 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-600">
                {n}
              </li>
            ))}
          </ul>
        </div>
      )}
  
     <p className='block text-gray-700 font-medium mb-2 my-2'>Total Pament : {total}</p>
    <button type="submit" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 text-sm text-center me-2 mb-2my-6 w-full bg-blue-600 font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200 my-6">Confirm booking</button>
   </form>
    </div>
   
  )
}

export default BookingForm