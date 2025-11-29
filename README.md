# Car Rental Reservation System

A simple React-based **Car Rental Reservation System** where users can:

- Select pick-up and drop-off dates  
- Enter driver age and number of passengers  
- See available cars filtered by capacity  
- Select a car and view a detailed rental summary including total price  

This project is ideal for practicing **React state management**, **component composition**, and **basic business logic**.

---

## Features

- 🎯 **Date selection**
  - Pick-up and drop-off dates with validation  
  - Drop-off date cannot be before pick-up date  

- 👤 **Driver age validation**
  - Minimum age is 18  
  - Warning text if the driver is underage  

- 🚗 **Car filtering**
  - Car list is filtered based on number of passengers  
  - Shows how many matching cars were found  
  - Each car card displays:
    - Name, type, gear (automatic/manual)
    - Passenger capacity & luggage capacity
    - Daily price
    - Features (tags like Bluetooth, Navigation, etc.)

- 📄 **Rental summary**
  - Selected car info (name + type)
  - Rental period in days
  - Driver age and passengers
  - Total price: `pricePerDay × days`
  - Helpful messages if car or dates are not selected yet

---

## Tech Stack

- **React** (functional components & hooks)
- **JavaScript (ES6+)**
- **CSS** (via `App.css` and utility classes)

No backend is required — all data comes from a local `CARS` constant.

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/car-rental-reservation.git
cd car-rental-reservation

2. Install dependencies
npm install

3. Start the development server
npm start

The app will typically be available at:
http://localhost:3000

Project Structure

src/
├─ components/
│  ├─ CarForm.jsx
│  ├─ CarList.jsx
│  ├─ CarCard.jsx
│  └─ RentalSummary.jsx
├─ constants/
│  └─ cars.js
├─ App.jsx
├─ App.css
└─ index.js

constants/cars.js

Contains the static list of cars:
	•	id
	•	name
	•	type (e.g. sedan, suv, hatchback, sports)
	•	passengers
	•	gear (automatic/manual)
	•	pricePerDay
	•	luggage
	•	image
	•	features (array of strings)
    
export const CARS = [
  {
    id: 1,
    name: "Toyota Corolla",
    type: "sedan",
    passengers: 5,
    gear: "automatic",
    pricePerDay: 45,
    luggage: 2,
    image: "/images/corolla.png",
    features: ["Air Conditioning", "Bluetooth", "USB Charger"],
  },
  // ...
];

Main Components

App.jsx
	•	Holds the main application state:
	•	pickupDate
	•	dropOffDate
	•	driverAge
	•	passengers
	•	selectedCar
	•	Calculates:
	•	days (difference between pick-up and drop-off)
	•	totalAmount (selectedCar.pricePerDay * days)
	•	Renders:
	•	<CarForm /> for input
	•	<CarList /> for available cars
	•	<RentalSummary /> for final calculation

CarForm.jsx

Form card where the user can:
	•	Choose pick-up date (cannot be before today)
	•	Choose drop-off date (cannot be before pick-up date)
	•	Enter driver age (min 18)
	•	Enter number of passengers (min 1)

All values are controlled via props like setPickupDate, setDropOffDate, etc.

CarList.jsx
	•	Receives cars, selectedCar, setSelectedCar, and passengers as props.
	•	Filters cars by:
    const filteredCars = cars.filter((car) => car.passengers >= passengers);
    	•	Shows:
	•	Number of cars found
	•	A message when no cars match the passenger count
	•	Maps over filteredCars and renders <CarCard /> for each.

CarCard.jsx

Displays a single car:
	•	Image, name, type, gear
	•	Luggage capacity and features
	•	Daily price
	•	“Select Car” / “Selected” button

Highlights the selected car using the isSelected prop and a CSS class.

RentalSummary.jsx

Shows a summary of the booking:
	•	Selected car (or placeholder if none selected)
	•	Rental period with dates and days count
	•	Driver age + underage warning if < 18
	•	Passenger count
	•	Total price with breakdown (pricePerDay × days)

Includes guard conditions like:
	•	No car selected → “No car selected yet”
	•	Invalid or missing dates → “Select pick-up and drop-off dates”
	•	Underage driver → “must be at least 18 years old”
	•	Otherwise → display total price

How the Day Calculation Works

    const getDayCount = () => {
  if (!pickupDate || !dropOffDate) return 0;

  const start = new Date(pickupDate);
  const end = new Date(dropOffDate);
  const diffTime = end - start;
  const diffDays = diffTime / (1000 * 60 * 60 * 24);

  return diffDays > 0 ? diffDays : 0;
};

    •	Ensures dates exist
	•	Converts to Date objects
	•	Calculates difference in milliseconds
	•	Converts to days
	•	Prevents negative values (returns 0 if result is not positive)

    Possible Improvements

Some ideas to extend this project:
	•	Add form validation messages under each field
	•	Add discounts (e.g. long-term rental discount)
	•	Add extra options (GPS, child seat, insurance)
	•	Persist selections in localStorage
	•	Fetch available cars from an API instead of a local constant
	•	Add currency formatting and i18n for multi-language support

