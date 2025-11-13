import { useDispatch, useSelector } from "react-redux"
import MovieCard from './../components/Elements/MovieCard';
import { useEffect } from "react";
import { fetchLatestMovies } from "../redux/movieSlice";
import UseTitle from "../hooks/UseTitle";
import { motion } from 'framer-motion';

const HomePage = () => {
UseTitle("Home");
const dispatch = useDispatch();
const {latest, status, error} = useSelector((state) => state.movies);
const {user} = useSelector(state => state.auth)

useEffect(()=> {
  dispatch(fetchLatestMovies())
}, [dispatch])

if (status === "loading") return (
  <div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
    <div role="status" className="w-full max-w-md animate-pulse px-4">
      <div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mb-4"></div>
      <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-full mb-3"></div>
      <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-5/6 mb-3"></div>
      <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-4/6 mb-3"></div>
      <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mb-3"></div>
      <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-full"></div>
      <span className="sr-only">Loading...</span>
    </div>
  </div>);

if (status === "failed") return <p className="dark: text-white text-5xl text-center">Error: {error}</p>
  return (
    <main>
{user && <h1 className="my-10 items-center dark:text-white font-extrabold text-2xl">Welcome to e-Cube {user?.name || user.email} </h1>}

    <div className="my-10 px-4">
      <div className="mx-auto max-w-6xl flex flex-wrap justify-center gap-8">
            {latest.map((movie, index) =>
              
              <motion.div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg hover:scale-105 transition-transform duration-200"
               initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}>
                {<MovieCard movie = {movie}/>}</motion.div>)}
      </div>
    </div>
      
      
    </main>
  )
}

export default HomePage
