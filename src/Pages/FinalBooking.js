import UseTitle from './../hooks/UseTitle';
import QRCodeDisplay from './../components/Elements/QRCodeDisplay';
import { useSelector } from 'react-redux';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db} from '../Firebase/config';
import { useEffect, useRef } from 'react';


const FinalBooking = () => {
UseTitle("your ticket for movie");
const {currentBooking} = useSelector((state)=> state.bookings);
const {user} = useSelector((state)=> state.auth);
const hasSavedRef = useRef(false);

useEffect(() => {
  
if (!currentBooking || !user) return;

    if (hasSavedRef.current) return;       // ✅ skip if already saved
    hasSavedRef.current = true; 

    const saveMovie = async () => {
      try {
        await addDoc(collection(db, "bookings"),{
          uid: user.id,
          type: "movie",
          title: currentBooking.movie,
          date: currentBooking.date,
            time: currentBooking.time,
            seats: currentBooking.seats,
            createdAt: serverTimestamp(),
            qrCode : JSON.stringify(currentBooking)
        },)
        
      } catch (error) {
        console.log(error)
      }
    };
    saveMovie();
  
}, [currentBooking, user]);

if (!currentBooking) return <p className='text-2xl items-center dark:text-white font-extrabold'>No booking Found. Please book a ticket first.</p>
  return (
  <main>
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-slate-800">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold text-green-600 mb-4">
          Booking Confirmed ✅
        </h2>
        <p className="text-lg font-semibold text-gray-800">
          {currentBooking.movie}
        </p>
        <p className="text-gray-600">Date: {currentBooking.date}</p>
        <p className="text-gray-600">Time: {currentBooking.time}</p>
        <p className="text-gray-600">Seats: {currentBooking.seats}</p>

        {/* QR Code */}
        <div className="mt-6 flex justify-center">
          <QRCodeDisplay booking={currentBooking} />
        </div>
      </div>
    </div>
  </main>
      
    
    
  )
}

export default FinalBooking
