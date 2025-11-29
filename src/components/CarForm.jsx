import React from "react";

const CarForm = ({
  pickupDate,
  dropOffDate,
  driverAge,
  passengers,
  setPickupDate,
  setDropOffDate,
  setDriverAge,
  setPassengers,
  today,
}) => {
  return (
    <div className="card">
      <h2 className="card-title">Search Rental</h2>

      <div className="car-form">
        {/* PICK-UP DATE */}
        <div className="form-field">
          <label className="form-label">Pick-up Date</label>
          <input
            className="form-input"
            type="date"
            value={pickupDate}
            min={today}
            onChange={(e) => setPickupDate(e.target.value)}
          />
          <span className="form-helper">
            Choose when you want to pick up the car
          </span>
        </div>

        {/* DROPOFF DATE */}

        <div className="form-field">
          <label className="form-label">Drop-off Date</label>
          <input
            className="form-input"
            type="date"
            value={dropOffDate}
            min={pickupDate || today}
            onChange={(e) => setDropOffDate(e.target.value)}
          />
          <span className="form-helper">Return the car after this date</span>
        </div>

        {/* DRIVER AGE */}

        <div className="form-field">
          <label className="form-label">Driver Age</label>
          <input
            type="number"
            min={18}
            value={driverAge}
            onChange={(e) => {
              const value = Number(e.target.value);
              setDriverAge(value > 0 ? value : 18);
            }}
          />
          <span className="form-helper">Must be at least 18 years old</span>
        </div>

        {/* PASSENGERS */}
        <div className="form-field">
          <label className="form-label">Passengers</label>
          <input
            type="number"
            min={1}
            value={passengers}
            onChange={(e) => {
              const value = Number(e.target.value);
              setPassengers(value > 0 ? value : 18);
            }}
          />
          <span className="form-helper">Number of people travelling</span>
        </div>
      </div>
    </div>
  );
};

export default CarForm;
