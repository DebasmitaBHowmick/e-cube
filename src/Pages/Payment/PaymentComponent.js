import { useState, useCallback } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "../../Firebase/config";
import { currentBooking as setCurrentBooking } from "../../redux/bookingSlice";

const PaymentComponent = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Get auth user and booking info from redux, using shallowEqual to avoid
  // selector warnings caused by returning new objects each render.
  const { user } = useSelector((state) => ({ user: state.auth.user }), shallowEqual);
  const { currentBooking: reduxBooking, total: reduxTotal } = useSelector(
    (state) => ({
      currentBooking: state.bookings.currentBooking,
      total: state.bookings.total,
    }),
    shallowEqual
  );

  const [isProcessing, setIsProcessing] = useState(false);
  const [closeModal, setCloseModal] = useState(false);

  // Prefer booking passed via location.state, otherwise fallback to Redux
  const payment = location.state?.booking || reduxBooking || null;

  // Fake payment simulation (replace with real gateway integration)
  const fakePayment = useCallback(
    () =>
      new Promise((resolve) => {
        setTimeout(() => resolve(true), 1200);
      }),
    []
  );

  const handlePayment = async (e) => {
    e.preventDefault();

    // Validate booking presence and seat selection
    if (!payment) {
      toast.error("No booking found to process payment.");
      return;
    }

    const seats = payment.selectedSeats ?? payment.seats ?? [];
    const totalAmount = payment.totalPrice ?? payment.total ?? reduxTotal ?? 0;

    if (!Array.isArray(seats) || seats.length === 0) {
      toast.error("No seats selected for payment.");
      return;
    }

    if (!user) {
      toast.error("You must be logged in to complete payment.");
      return;
    }

    setIsProcessing(true);

    try {
      //  Process payment (simulate here)
      const success = await fakePayment();
      if (!success) throw new Error("Payment failed");

      //  Persist booking to Firestore
      const showId = `SHOWUID-${Math.floor(Math.random() * 10000000)}`;

      const bookingPayload = {
        userId: user.id ?? user.uid ?? null,
        title: payment.event ?? payment.title ?? "Untitled Event",
        date: payment.date ?? null,
        time: payment.time ?? null,
        seats: seats,
        theatre: payment.theatre ?? null,
        total: totalAmount,
        showId,
        createdAt: serverTimestamp(),
        type: "event",

        //for QR
        qrCode: JSON.stringify({
        title: payment.event,
      date: payment.date,
      time: payment.time,
      seats: payment.selectedSeats ?? payment.seats,
      theatre: payment.theatre,
      total: payment.totalPrice ?? payment.total,
      showId,
        }),
        
        rawPayload: payment, // store full booking snapshot if needed
      };

      const bookingRef = await addDoc(collection(db, "bookings"), bookingPayload);
      console.log("Booking saved with ID:", bookingRef.id);

      // Update Redux booking with firestore id 
      dispatch(setCurrentBooking({ ...payment, firestoreId: bookingRef.id }));

      toast.success("Payment successful! Booking saved.");
      navigate("/final-event");
    } catch (err) {
      console.error("Payment error:", err);
      toast.error(err?.message || "Payment or booking failed");

      navigate("/payment-failed");
    } finally {
      setIsProcessing(false);
    }
  };

  if (closeModal) return null;

  return (
    <section>
      <div className="fixed inset-0 w-full h-full bg-black bg-opacity-50"></div>

      <div
        className="fixed inset-0 z-50 flex justify-center items-center overflow-y-auto"
        aria-modal="true"
        role="dialog"
      >
        <div className="relative p-4 w-full max-w-md">
          <div className="relative bg-white rounded-lg shadow dark:bg-gray-700">
            {/* Close Button */}
            <button
              onClick={() => setCloseModal(true)}
              type="button"
              className="absolute top-3 right-2.5 text-gray-400 hover:text-gray-900 bg-transparent hover:bg-gray-200 rounded-lg p-1.5 dark:hover:bg-gray-800 dark:hover:text-white"
            >
              <i className="bi bi-x-lg" />
              <span className="sr-only">Close modal</span>
            </button>

            <div className="py-6 px-6 lg:px-8">
              <h3 className="mb-4 text-xl font-medium text-gray-900 dark:text-white flex items-center">
                <i className="bi bi-credit-card mr-2" />
                CARD PAYMENT
              </h3>

              <form onSubmit={handlePayment} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block mb-2 text-sm font-medium">Name:</label>
                  <input
                    type="text"
                    value={user?.displayName || user?.name || ""}
                    disabled
                    className="w-full p-2.5 text-sm rounded-lg border bg-gray-50 text-gray-900 dark:bg-gray-600 dark:text-white"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block mb-2 text-sm font-medium">Email:</label>
                  <input
                    type="text"
                    value={user?.email || ""}
                    disabled
                    className="w-full p-2.5 text-sm rounded-lg border bg-gray-50 text-gray-900 dark:bg-gray-600 dark:text-white"
                  />
                </div>

                {/* Card (Demo only) */}
                <div>
                  <label className="block mb-2 text-sm font-medium">Card Number:</label>
                  <input
                    type="text"
                    value="4215 6254 6259 7845"
                    disabled
                    className="w-full p-2.5 text-sm rounded-lg border bg-gray-50 text-gray-900 dark:bg-gray-600 dark:text-white"
                  />
                </div>

                <div className="flex gap-3">
                  <div>
                    <label className="block mb-2 text-sm font-medium">Expiry Month:</label>
                    <input
                      type="text"
                      value="03"
                      disabled
                      className="w-20 p-2.5 text-sm rounded-lg border bg-gray-50 text-gray-900 dark:bg-gray-600 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block mb-2 text-sm font-medium">Expiry Year:</label>
                    <input
                      type="text"
                      value="30"
                      disabled
                      className="w-20 p-2.5 text-sm rounded-lg border bg-gray-50 text-gray-900 dark:bg-gray-600 dark:text-white"
                    />
                  </div>
                </div>

                {/* Security Code */}
                <div>
                  <label className="block mb-2 text-sm font-medium">Security Code:</label>
                  <input
                    type="text"
                    value="602"
                    disabled
                    className="w-full p-2.5 text-sm rounded-lg border bg-gray-50 text-gray-900 dark:bg-gray-600 dark:text-white"
                  />
                </div>

                {/* Total */}
                <p className="text-center mb-4 text-2xl font-semibold text-lime-500">
                  ₹ {payment?.totalPrice ?? payment?.total ?? reduxTotal ?? 0}
                </p>

                {/* Pay Button */}
                <button
                  type="submit"
                  disabled={isProcessing}
                  className={`w-full px-5 py-2.5 text-sm font-medium text-white rounded-lg ${
                    isProcessing
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-700 hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-700"
                  }`}
                >
                  {isProcessing ? "Processing..." : <><i className="bi bi-lock-fill mr-2" />PAY NOW</>}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PaymentComponent;
