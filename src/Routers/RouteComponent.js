import { Routes, Route } from "react-router-dom"
import {Booking, EventPage, FinalBooking, HomePage, MovieDetails, UpcomingMovies, PageNotFound} from './../Pages/index';
import EventFinalBooking from './../Pages/eventBooking/EventFinalBooking';
import EventBookingPage from './../Pages/eventBooking/EventBookingPage';

import ProtectedRoutes from './ProtectedRoutes';
import BookingHistory from './../SignUp/BookingHistory';

import PaymentComponent from './../Pages/Payment/PaymentComponent';
import Failed from './../Pages/Payment/Failed';
import MoviePayment from './../Pages/Payment/MoviePayment';





const RouteComponent = () => {
  return (
    <main>
        <Routes>
            <Route path="/" element={<HomePage/>}/>
            <Route path="/upcoming" element={<UpcomingMovies/>}/>
            <Route path="/movies/:id" element={<MovieDetails/>}/>
            <Route path="/booking" element={<ProtectedRoutes><Booking/></ProtectedRoutes>}/>
            <Route path="/final-movie" element={<ProtectedRoutes><FinalBooking/></ProtectedRoutes>}/>
            <Route path="/events" element={<EventPage/>}/>
            <Route path="/book-event" element={<ProtectedRoutes><EventBookingPage/></ProtectedRoutes>}/>
            <Route path="/final-event" element={<ProtectedRoutes><EventFinalBooking/></ProtectedRoutes>}/>
            <Route path="/movie-pay" element={<ProtectedRoutes><MoviePayment/></ProtectedRoutes>}/>
          <Route path="/payment" element={<ProtectedRoutes><PaymentComponent/></ProtectedRoutes>}/>
            <Route path="/payment-failed" element={<ProtectedRoutes><Failed/></ProtectedRoutes>}/>
            <Route path="/booking-history" element={<ProtectedRoutes><BookingHistory/></ProtectedRoutes>}/>
            <Route path="*" element={<PageNotFound/>}/>
        </Routes>
    </main>
  )
}

export default RouteComponent