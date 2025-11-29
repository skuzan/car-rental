import { useState } from "react";
import "./App.css";
import CarForm from "./components/CarForm";
import CarList from "./components/CarList";
import { CARS } from "./constants/cars";
import RentalSummary from "./components/RentalSummary";

const today = new Date().toISOString().split("T")[0];

function App() {
  const [pickupDate, setPickupDate] = useState(today);
  const [dropOffDate, setDropOffDate] = useState("");
  const [driverAge, setDriverAge] = useState(18);
  const [passengers, setPassengers] = useState(1);
  const [selectedCar, setSelectedCar] = useState(null);

  //DAY

  const getDayCount = () => {
    if (!pickupDate || !dropOffDate) return 0;

    const start = new Date(pickupDate);
    const end = new Date(dropOffDate);
    const diffTime = end - start;
    const diffDays = diffTime / (1000 * 60 * 60 * 24);

    return diffDays > 0 ? diffDays : 0;
  };

  const days = getDayCount();

  //TOTAL AMOUNT

  const totalAmount =
    selectedCar && days > 0 ? selectedCar.pricePerDay * days : 0;

  return (
    <div className="App">
      <header className="App-header">
        <h1 className="app-title">CAR RENTAL</h1>
        <p className="app-subtitle">Car Rental Reservation System</p>
      </header>

      <div className="app-content">
        <div>
          <CarForm
            pickupDate={pickupDate}
            dropOffDate={dropOffDate}
            driverAge={driverAge}
            passengers={passengers}
            setPickupDate={setPickupDate}
            setDropOffDate={setDropOffDate}
            setDriverAge={setDriverAge}
            setPassengers={setPassengers}
            today={today}
          />

          <CarList
            cars={CARS}
            selectedCar={selectedCar}
            setSelectedCar={setSelectedCar}
            passengers={passengers}
          />
        </div>

        {/* CARD */}
        <div>
          <RentalSummary
            selectedCar={selectedCar}
            pickupDate={pickupDate}
            dropOffDate={dropOffDate}
            driverAge={driverAge}
            passengers={passengers}
            days={days}
            totalAmount={totalAmount}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
