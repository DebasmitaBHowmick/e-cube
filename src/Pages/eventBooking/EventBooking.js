
import { useState } from 'react';
import UseTitle from './../../hooks/UseTitle';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { currentBooking } from '../../redux/bookingSlice';
import { toast } from 'react-toastify';
import {default as handleLogin} from "../../components/Layout/Header"
import SeatsBook from '../../components/Elements/SeatsBook';



const EventBooking = () => {

UseTitle("Event");
const location = useLocation();
const event = location?.state?.event
const navigate = useNavigate()

const [date, setDate] = useState(new Date().toISOString().split("T")[0]);
const [time, setTime] = useState("10:00 AM");
const [open, setOpen] = useState(false);
const [theatre, setTheatre] = useState("Stein Auditorium");
const [selectedSeats, setSelectedSeats] = useState([]);
const [totalPrice, setTotalPrice] = useState(0);

const dispatch = useDispatch()
const {user} = useSelector(state => state.auth);

const handleSeatSelection = ({ selected, total }) => {
  setSelectedSeats(selected);
  setTotalPrice(total);
};

const handleSubmitEvent = (e) => {
  e.preventDefault();

  if (!user) {
    toast.info("Please login to book your tickets");
    handleLogin();
    return;
  }

  if (selectedSeats.length === 0) {
    toast.warn("Please select at least one seat!");
    return;
  }

  const eventBooking = {
    event: event.name,
    date,
    time,
    theatre,
    selectedSeats,
    totalPrice,
    };

  dispatch(currentBooking(eventBooking));

  toast.success("Proceed to confirm your booking")
  navigate("/payment", { state: { booking: eventBooking } });
  
};


  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-slate-800 transition-all duration-300">
  <form onSubmit={handleSubmitEvent} className={`bg-white shadow-xl rounded-2xl p-8 transition-all duration-500 ease-in-out ${
          open ? "w-full max-w-5xl" : "w-full max-w-md"
        }`}>

    <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">
      Book Your Tickets
    </h2>

    <h3 className="text-xl font-semibold text-gray-800 mb-6 text-center">
      Tickets for: <span className="text-blue-500">{event.name}</span>
    </h3>

    <div className="mb-6">
      <label className="block text-gray-700 font-medium mb-2">Date</label>
      <input onChange={(e)=> setDate(e.target.value)} value={date}
        type="date"
        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
      />
    </div>

    <div className="mb-6">
      <label className="block text-gray-700 font-medium mb-2">Theatre near Me: </label>
      <select onChange={(e)=> setTheatre(e.target.value)} value={theatre} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
        <option>Stein Auditorium</option>
        <option>LTG Auditorium</option>
        <option>Sri Ram centre</option>
        <option>Akshara Auditorium</option>
      </select>
    </div>
    
<div className="mb-6">
      <label className="block text-gray-700 font-medium mb-2">Show Time</label>
      <select onChange={(e)=> setTime(e.target.value)} value={time} className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none">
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
            <SeatsBook onSelectionChange={handleSeatSelection} />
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

    <button
      type="submit" className="text-white bg-gradient-to-br from-purple-600 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-blue-300 dark:focus:ring-blue-800 text-sm text-center me-2 mb-2my-6 w-full bg-blue-600 font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200 my-6">
      Confirm Booking
    </button>
  </form>
</div>
  );
};

export default EventBooking;