import CarCard from "./CarCard"


const CarList = ({cars, selectedCar, setSelectedCar, passengers}) => {

    const filteredCars = cars.filter((car)=> car.passengers>=passengers)


  return (

    <div className='card car-list-wrapper'>
        <div className='car-list-header'>
            <h2 className='card-title'>Available Cars</h2>
             <span className='car-list-subtitle'>
                {filteredCars.length} car{filteredCars.length>1 ? 's' : ''} found
                </span>   
        </div>

        {filteredCars.length === 0 ? (
            <p className='summary-empty'> No cars available for {passengers} passenger(s).</p>
        ) : (
            <div className='car-list'>
                {filteredCars.map((car)=>(
                    <CarCard
                    key={car.id}
                    car={car}
                    isSelected = {selectedCar?.id === car.id}
                    onSelect = {()=>setSelectedCar(car)}
                    
                    
                    />
                ))}

            </div>
        )}

    </div>
  )
}

export default CarList