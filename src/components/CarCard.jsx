import React from 'react'

const CarCard = ({car, isSelected, onSelect}) => {

    const gearLabel =
    car.gear.charAt(0).toUpperCase() + car.gear.slice(1);
  return (
    <div className={`car-card ${isSelected ? 'selected' : '' }`}>
      <div className='car-image-wrapper'>
        <img className='car-image' src={car.image} alt={car.name} />
        <span className='car-type-chip'>{car.type.toUpperCase()}</span>
        <span className='car-gear-chip'> {gearLabel}</span>
      </div>

      <div className='car-meta'>
        Luggage : {car.luggage}, Gear : {gearLabel}

      </div>

      <div className='car-features'>
        {car.features.map((feature)=>(
          <span key={feature} className='car-feature-pill'>{feature}</span>
        ))}
      </div>

      <div className='car-footer'>
        <div className='car-price'>
          {car.pricePerDay} € <span>/ day</span>
        </div>

        <button 
        type='button'
        className='btn btn-primary'
        onClick={onSelect}
        >
        {isSelected ? 'Selected' : 'Select Car'}

        </button>
      </div>

    </div>
  )
}

export default CarCard