import { Link } from "react-router-dom"

const BookingEmpty = () => {
  return (
    <main className="my-6 mr-6 min-h-screen">
       <section className="text-xl text-center max-w-4xl mx-auto my-10 py-5 dark:text-slate-100 border dark:border-slate-700 rounded">
        <div className="my-5">
            <p className="bi bi-film text-green-600 text-7xl mb-5"></p>
            <p>Oops! Your order History looks empty!</p>
            <p>Book your tickets now for fullfilment.</p>
        </div>
        <Link to="/" type="button" className="text-white bg-blue-700 hover:bg-blue-800 rounded-lg text-lg px-5 py-2.5 mr-2 mb-2 dark:bg-blue-600 dark:hover:bg-blue-700 focus:outline-none">Book Now! <i className="ml-2 bi bi-film"></i></Link>
    </section>  
  
    </main>
  )
}

export default BookingEmpty