import UseTitle from './../../hooks/UseTitle';
import {  useState} from "react"
import { useDispatch, useSelector} from "react-redux";
import { currentBooking } from "../../redux/bookingSlice";
import { useNavigate } from "react-router-dom";
import { useLocation } from 'react-router-dom';
import {default as handleLogin} from "../Layout/Header"
import { toast } from 'react-toastify';
import SeatsBook from './SeatsBook';

const BookingForm = () => {
const location = useLocation();
const movie = location?.state?.movie;

UseTitle("Booking");
const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

const [time, setTime] = useState("10:00 AM");
const [open, setOpen] = useState(false)
const [theatre, setTheatre] = useState("PVR");
const [selectedSeats, setSelectedSeats] = useState([]);
const [totalPrice, setTotalPrice] = useState(0);
const dispatch = useDispatch();
const navigate = useNavigate();

const {user} = useSelector(state => state.auth);

const handleMovieSeatSelection = ({ selected, total }) => {
  setSelectedSeats(selected);
  setTotalPrice(total);
};



const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    
    if (!user) {
        toast.info("Please login to book your tickets");
        handleLogin();
        return;
      }
    
      if (selectedSeats.length === 0) {
        toast.warn("Please select at least one seat!");
        return;
      }
    

  // If user is logged in, proceed with booking
  const bookingMovieDetails = {
    type: "movie",
    movie: movie.name,
    date,
    time,
    selectedSeats,
    theatre,
    totalPrice,

  };

  dispatch(currentBooking(bookingMovieDetails));

  toast.success("Proceed to confirm your payment");

  navigate("/movie-pay", {state: {booking: bookingMovieDetails}});
  } catch (error) {
    toast.error("Something went wrong. Please try again", error.message)
  }
};



  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-slate-800 transition-all duration-300">
      <form onSubmit={handleSubmit} className={`bg-white shadow-xl rounded-2xl p-8 transition-all duration-500 ease-in-out ${
          open ? "w-full max-w-5xl" : "w-full max-w-md"
        }`}>
        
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
      <option>10:00 AM</option>
        <option>1:00 PM</option>
        <option>4:00 PM</option>
        <option>7:00 PM</option>
        <option>10:00 PM</option>     
    </select>
    </div>
  
    <button onClick={() => setOpen(!open)} type="button"
          className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center transition duration-200">
          {open ? "Hide Seats" : "Select Seats"}
          <svg
            className={`w-2.5 h-2.5 ml-3 transform transition-transform ${
              open ? "rotate-180" : "rotate-0"
            }`} aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none"viewBox="0 0 10 6"><path
              stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"  strokeWidth="2" d="m1 1 4 4 4-4"
               />
          </svg>
        </button>

        {/* Seat Layout */}
        {open && (
          <div className="mt-6 border-t border-gray-200 pt-6">
            <SeatsBook onSelectionChange={handleMovieSeatSelection} />
          </div>
        )}

        {/* Selected & Price Summary */}
        <p className="block text-gray-700 font-medium mt-4 mb-2">
          Selected Seats:{" "}
          <span className="text-blue-600 font-semibold">
            {selectedSeats.length > 0 ? selectedSeats.join(", ") : "None"}
          </span>
        </p>
  
  <p className="block text-gray-700 font-medium mb-4">
  Total Payment: <span className="text-green-600 font-bold">₹{totalPrice}</span>
</p>
    <button type="submit" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 text-sm text-center me-2 mb-2my-6 w-full bg-blue-600 font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200 my-6">Confirm booking</button>
   </form>
    </div>
   
  )
}

export default BookingForm