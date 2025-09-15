import { useSelector } from "react-redux";
import QRCodeDisplay from "../../components/Elements/QRCodeDisplay";
import UseTitle from './../../hooks/UseTitle';
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db} from "../../Firebase/config";
import { useEffect} from "react";
import { toast } from "react-toastify";


const EventFinalBooking = () => {
UseTitle("Your ticket for Event");

const {currentBooking} = useSelector((s) => s.bookings);
const {user} = useSelector((state) => state.auth);

useEffect(()=> {

 if (currentBooking && user) {
    const saveBooking = async () => {
      try {
        await addDoc(collection(db, "bookings"), {
          uid: user.id,
          type: "event",
          title: currentBooking.event,
          date: currentBooking.date,
            time: currentBooking.time,
            seats: currentBooking.seats,
            createdAt: serverTimestamp(),
            qrCode : JSON.stringify(currentBooking)
        })
        
      } catch (error) {
        toast.error("Error saving booking:", error);
      }
    }
    saveBooking();
  }
}, [currentBooking, user])

if (!currentBooking) return <p className='text-2xl items-center dark:text-white font-extrabold'>No booking Found. Please book a ticket first.</p>

  return (
    <div>
        <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-slate-800">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold text-green-600 mb-4">
          Booking Confirmed ✅
        </h2>
        <p className="text-lg font-semibold text-gray-800">
          {currentBooking.event}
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
    </div>
  )
}

export default EventFinalBooking