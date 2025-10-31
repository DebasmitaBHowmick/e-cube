import { useMemo, useState, useEffect } from "react";

const SeatsBook = ({
  layout = { rows: 8, seatsPerRow: 12, aislePosition: 5 },
  seatsType = {
    regular: { name: "Regular", price: 150, rows: [0, 1, 2] },
    premium: { name: "Premium", price: 250, rows: [3, 4, 5] },
    vip: { name: "VIP", price: 350, rows: [6, 7] },
  },
  bookedSeats = [],
  onSelectionChange = () => {},
}) => {
  // ✅ find type by row
  const getSeatType = (row) => {
    for (const key in seatsType) {
      if (seatsType[key].rows.includes(row)) {
        return seatsType[key];
      }
    }
    return seatsType.regular;
  };

  // correct spelling layout.rows (not layout.row)
  const initializeSeats = useMemo(() => {
    const seats = [];
    for (let row = 0; row < layout.rows; row++) {
      const seatRow = [];
      const seatTypeInfo = getSeatType(row);
      for (let seat = 0; seat < layout.seatsPerRow; seat++) {
        const seatId = `${String.fromCharCode(65 + row)}${seat + 1}`;
        seatRow.push({
          id: seatId,
          row,
          seat,
          type: seatTypeInfo.name,
          price: seatTypeInfo.price,
          status: bookedSeats.includes(seatId) ? "booked" : "available",
          selected: false,
        });
      }
      seats.push(seatRow);
    }
    return seats;
  }, // eslint-disable-next-line react-hooks/exhaustive-deps
  [layout, seatsType, bookedSeats]);

  const [seats, setSeats] = useState(initializeSeats);

  const getSeatClassName = (seat) => {
    const base =
      "w-8 h-8 sm:h-10 lg:w-12 lg:h-12 m-1 rounded-t-lg border-2 flex items-center justify-center text-sm font-bold transition-all duration-200 ";
    if (seat.status === "booked")
      return base + "bg-gray-300 border-gray-400 text-gray-500 cursor-not-allowed";
    if (seat.selected)
      return base + "bg-blue-600 text-white border-blue-700 cursor-pointer";
    return base + "bg-white text-blue-800 border-blue-300 hover:bg-blue-100 cursor-pointer";
  };

  // toggle seat
  const handleSeatClick = (rowIndex, seatIndex) => {
    setSeats((prevSeats) => {
      const updated = prevSeats.map((r) => r.map((s) => ({ ...s })));
      const seat = updated[rowIndex][seatIndex];
      if (seat.status === "booked") return prevSeats;
      seat.selected = !seat.selected;
      return updated;
    });
  };

  // trigger parent update
  useEffect(() => {
    const selected = [];
    let total = 0;
    seats.forEach((row) =>
      row.forEach((s) => {
        if (s.selected) {
          selected.push(s.id);
          total += s.price;
        }
      })
    );
    onSelectionChange({ selected, total });
  }, 
  // eslint-disable-next-line react-hooks/exhaustive-deps
  [seats]);

  // render half of row split by aisle
  const renderSeatSection = (seatRow, startIndex, endIndex, rowIndex) => (
    <div className="flex">
      {seatRow.slice(startIndex, endIndex).map((seat, index) => (
        <div
          key={seat.id}
          className={getSeatClassName(seat)}
          title={`${seat.id} - ${seat.type} ₹${seat.price}`}
          onClick={() => handleSeatClick(rowIndex, startIndex + index)}>
          {seat.id}
        </div>
      ))}
    </div>
  );

  return (
    <div className="bg-gray-50 p-4 rounded-lg shadow-inner my-4">
      <h3 className="text-lg font-semibold text-gray-700 text-center mb-4">
        Select Your Prefered Seats
      </h3>
      <p className="text-sm font-semibold text-gray-700 text-center mb-4">all eyes are here!</p>
      <div className="h-[4px] w-full bg-gradient-to-r from-gray-500 via-gray-200 to-gray-500 my-4"/>

      <div className="flex flex-col items-center">
        {seats.map((row, rowIndex) => (
          <div key={rowIndex} className="flex items-center mb-2">
            <span className="w-8 text-center font-bold text-gray-600 mr-4">
              {String.fromCharCode(65 + rowIndex)}
            </span>
            {renderSeatSection(row, 0, layout.aislePosition, rowIndex)}
            <div className="w-8" />
            {renderSeatSection(row, layout.aislePosition, layout.seatsPerRow, rowIndex)}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SeatsBook;

