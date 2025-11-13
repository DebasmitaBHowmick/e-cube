import { motion } from 'framer-motion';
import UseTitle from './../hooks/UseTitle';
import { useDispatch, useSelector} from 'react-redux';
import { fetchUpcomingMovies } from '../redux/movieSlice';
import { useEffect } from 'react';
import UpcomingMovie from './../components/Elements/UpcomingMovie';

const UpcomingMovies = () => {
UseTitle("Upcoming");
const dispatch = useDispatch();
const {upcoming, status, error} = useSelector((status)=> status.movies);

useEffect(()=> {
  dispatch(fetchUpcomingMovies())
}, [dispatch])

if(status === "loading") return (<div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
    <div role="status" className="w-full max-w-md animate-pulse px-4">
      <div className="h-4 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mb-4"></div>
      <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-full mb-3"></div>
      <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-5/6 mb-3"></div>
      <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-4/6 mb-3"></div>
      <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-3/4 mb-3"></div>
      <div className="h-3 bg-gray-200 rounded-full dark:bg-gray-700 w-full"></div>
      <span className="sr-only">Loading...</span>
    </div>
  </div>)
if (status === "failed") return <p>{error}</p>
 


  return (
    <main>
      <div className='my-10 px-4'>
        <div className='mx-auto max-w-6xl flex flex-wrap justify-center gap-6'>
      {upcoming.map((upcoming, index) => 
        <motion.div key={index} className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow hover:shadow-lg hover:scale-105 transition-transform duration-200"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}>
        <UpcomingMovie upcoming= {upcoming}/>
      </motion.div>)}
    </div>
      </div>
      

    </main>
  )
}

export default UpcomingMovies
