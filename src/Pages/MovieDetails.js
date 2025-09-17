
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { fetchLatestMovies } from "../redux/movieSlice";
import { useEffect } from "react";
import UseTitle from './../hooks/UseTitle';


const MovieDetails = () => {


const {id} = useParams();
const dispatch = useDispatch();

const {latest, status} = useSelector((state) => state.movies);

useEffect(()=> {
  if (latest.length===0) {
    dispatch(fetchLatestMovies())
  }
}, [dispatch, latest]);

const movie = [...latest].find((item) => item.id ===id);

UseTitle(movie?.name || "Movie Details");

const navigate = useNavigate()


if (status==="loading") return <p className="items-center dark:text-white text-xl font-sans">Loading ...</p>
if(!movie) return <p>No movie Found</p>

const handleBooking = (e)=> {
  e.preventDefault();
  navigate ("/booking", {state: {movie}});
};

  return (
    <main className="min-h-screen">
       <section className="flex justify-around flex-wrap py-6 m-auto">
        <div className="max-w-md h-auto">
           <img src={movie.image} className=" rounded-lg my-5 mx-5"alt={movie.name} /> 
        </div>

        <div className="max-w-5xl ml-4 px-5 text-gray-700 text-lg dark:text-white">
           <h1 className="text-2xl text-wrap mb-2 text-gray-700 font-bold dark:text-white dark:font-bold items-center">
                {movie.name}
           </h1>
           <p className= "text-sm text-gray-700 dark:text-white mb-4 lg:text-left p-2 text-bold">IMDB: {movie.imdb}</p>
          <p className= "text-lg text-wrap text-gray-700 dark:text-white mb-10">Starring : {movie.starCast}</p> 
           <p className= "text-lg text-wrap text-gray-700 dark:text-white mb-10">Plot:<br/>{movie.description}</p>
           <p className= "text-lg text-wrap text-gray-700 dark:text-white mb-10">Reception:<br/>{movie.reception}</p>
        </div>
    
    <div>
      <section>
        <p className="my-4 text-gray-700 dark:text-white">
            <span className="text-base mr-2 font-bold">Genre: </span>
            <span>{movie.Genre} </span>
          </p>

          <p className="my-4  text-gray-700 dark:text-white">
            <span className="text-base mr-2 font-bold">Releasing in </span>
            <span>{movie.releaseDate} </span>
          </p>
          <p className="my-4  text-gray-700 dark:text-white">
            <span className="text-base mr-2 font-bold">Pay : </span>
            <span>{movie.price} </span>
          </p>
          <button onClick= {handleBooking}className="text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:bg-gradient-to-bl focus:ring-4 focus:outline-none focus:ring-cyan-300 dark:focus:ring-cyan-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">Book Now!</button>
      </section>
      
    </div>
      </section>
    </main>
  )
}

export default MovieDetails
