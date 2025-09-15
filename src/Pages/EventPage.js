
import UseTitle from './../hooks/UseTitle';
import EventCard from './../components/Elements/EventCard';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { fetchEvents } from '../redux/eventsSlice';

const EventPage = () => {
UseTitle("Event");

const {latest, status, error} = useSelector((state) => state.events)
const dispatch = useDispatch();

useEffect(()=> {
  dispatch(fetchEvents())
}, [dispatch])

if (status === "loading") return (<div className="flex items-center justify-center min-h-screen bg-gray-50 dark:bg-gray-900">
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

if (status === "failed") return <p className='dark: text-white text-5xl text-center'>{error.message}</p>
  return (
    <main>
      
      <div className='my-10 flex flex-wrap justify-center gap-6 lg:flex-row'>
        {latest.map((event, index)=> <div key={index}><EventCard event = {event}/></div>)}
        
      </div>
    </main>
  )
}

export default EventPage
