import { useNavigate } from "react-router-dom";


const EventCard = ({event}) => {

const {name, description, genre, image, releaseDate, price} = event;

const navigate = useNavigate();

const handleEventBooking=(e)=> {
    e.preventDefault();
    navigate('/book-event', {state: {event}})
}
  return (
<div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    <div>
        <img className="rounded-t-lg" src={image} alt={name} />
    </div>
    <div className="p-5">
        <div>
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{name}</h5>
        </div>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Genre: {genre}</p>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Plot: {description}</p>
        <div className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
            Release Date: {releaseDate}
        </div>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Pay: {price}</p>
        <div>
          <button onClick={handleEventBooking}className="text-white bg-gradient-to-br from-green-400 to-blue-600 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-green-200 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-2 py-2.5 text-center me-2 mb-2 my-4">
         Book Now
        </button>
        </div>
        
    </div>
</div>

  )
}

export default EventCard