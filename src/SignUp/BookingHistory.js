
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { collection, query, where, getDocs } from "firebase/firestore";
import { db } from "../Firebase/config";   
import BookingEmpty from "./BookingEmpty";
import QRCodeDisplay from "../components/Elements/QRCodeDisplay";
import { toast } from "react-toastify";

const BookingHistory = () => {
  const { user } = useSelector((state) => state.auth); 
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchBookings = async () => {
      try {
        const q = query(
          collection(db, "bookings"),
          where("id", "==", user.id)
        
        );

        const snap = await getDocs(q);
        
        const results = snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        setBookings(results);
      } catch (err) {
        toast.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [user]);

 
  if (!user) {
    return (
      <p className="text-center mt-10 text-lg dark:text-slate-100">
        Please log in to view your booking history.
      </p>
    );
  }

if (loading) {
    return (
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
  </div>
 
    );
  }

  return (
    <main className="max-w-4xl mx-auto p-4">
      <h2 className="text-2xl text-center font-semibold dark:text-slate-100 my-10 underline underline-offset-8">
        My Booking History
      </h2>

      {bookings.length > 0 ? (
        bookings.map((b, index) => (
          <div
            key={index}
            className="p-4 mb-4 border border-gray-300 rounded-md dark:border-slate-700 dark:text-slate-200" >
              
            <p className="font-bold">
              {b.type === "movie" ? "🎬 Movie" : "🎟 Event"}: {b.title}
            </p>
            <p className="dark:text-white my-2">Date: {b.date}</p>
            {b.time && <p className="dark:text-white">Time: {b.time}</p>}
            <p className="dark:text-white my-2">Seats: {b.seats}</p>
            <p className="dark:text-white my-2">Total amount paid: {b.total} </p>
             <p className="dark:text-white my-2">ShowID : {b.showId}</p> 
            {b.qrCode && <div className="mt-4 flex justify-center">
          <QRCodeDisplay booking={JSON.parse(b.qrCode)} />
        </div>}
            
          </div>
        ))
      ) : (
        <BookingEmpty />
      )}
    </main>
  );
};

export default BookingHistory;
