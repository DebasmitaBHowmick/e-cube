
import { useSelector } from "react-redux";
import QRCodeDisplay from "../../components/Elements/QRCodeDisplay";

const EventFinalBooking = () => {
  const { currentBooking } = useSelector((s) => s.bookings);

  if (!currentBooking) {
    return (
      <p className="text-2xl items-center dark:text-white font-extrabold text-center mt-20">
        No booking found. Please book a ticket first.
      </p>
    );
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-slate-800">
      <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-md text-center">
        <h2 className="text-2xl font-bold text-green-600 mb-4">
          Booking Confirmed ✅
        </h2>

        <p className="text-lg font-semibold text-gray-800">{currentBooking.event}</p>
        <p className="text-gray-600">Date: {currentBooking.date}</p>
        <p className="text-gray-600">Time: {currentBooking.time}</p>
        <p className="text-gray-600">Seats: {currentBooking.selectedSeats}</p>
        <p className="text-gray-600">Total amount: {currentBooking.totalPrice}</p>
        {currentBooking.theatre && (
          <p className="text-gray-600">Theatre: {currentBooking.theatre}</p>
        )}

        <div className="mt-6 flex justify-center">
          <QRCodeDisplay booking={currentBooking} />
        </div>
      </div>
    </div>
  );
};

export default EventFinalBooking;


