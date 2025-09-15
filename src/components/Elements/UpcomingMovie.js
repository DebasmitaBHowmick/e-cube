
const UpcomingMovie = ({upcoming}) => {
const {name, image, description, releaseDate, Genre, starCast} = upcoming;
  return (
    

<div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
    <div >
        <img className="rounded-t-lg min-w-full h-auto" src={image} alt={name} />
    </div>
    <div className="p-5">
        <div to="/">
            <h5 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{name}</h5>
        </div>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Releasing: {releaseDate}</p>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Genre: {Genre}</p>
        <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">Plot: {description}</p>
        <div className="inline-flex items-center text-white bg-gradient-to-r from-green-400 via-green-500 to-green-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-green-300 dark:focus:ring-green-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">
            Starring : {starCast}
        </div>
    </div>
</div>

  )
}

export default UpcomingMovie