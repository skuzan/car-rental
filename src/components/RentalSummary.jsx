import React from "react";

const RentalSummary = ({
  selectedCar,
  pickupDate,
  dropOffDate,
  driverAge,
  passengers,
  days,
  totalAmount,
}) => {
  const hasCar = !!selectedCar;
  const hasDates = pickupDate && dropOffDate && days > 0;
  const isUnderage = driverAge && driverAge < 18;
  const canCalculate = hasCar && hasDates && !isUnderage;

  return (
    <div className="card summary-card">
      <h2 className="card-title">Rental Summary</h2>

      {/* CAR */}
      <div className="summary-section">
        <div className="summary-label">Car</div>
        <div className="summary-value">
          {hasCar ? (
            <>
              {selectedCar.name}{" "}
              <span className="summary-muted">
                ({selectedCar.type.toUpperCase()})
              </span>
            </>
          ) : (
            <span className="summary-empty">No car selected yet</span>
          )}
        </div>
      </div>

      <div className="summary-divider" />

      {/* RENTAL PERIOD */}
      <div className="summary-section">
        <div className="summary-label">Rental period</div>
        <div className="summary-value">
          {hasDates ? (
            <>
              {pickupDate} → {dropOffDate}{" "}
              <span className="summary-muted">
                ({days} day{days > 1 ? "s" : ""})
              </span>
            </>
          ) : (
            <span className="summary-empty">
              Select pick-up and drop-off dates
            </span>
          )}
        </div>
      </div>

      {/* DRIVER INFO */}
      <div className="summary-section">
        <div className="summary-label">Driver</div>
        <div className="summary-value">
          Age {driverAge || "-"}
          {isUnderage && (
            <span className="summary-muted">
              {" "}
              – must be at least 18 years old
            </span>
          )}
        </div>
      </div>

      {/* PASSENGERS */}
      <div className="summary-section">
        <div className="summary-label">Passengers</div>
        <div className="summary-value">
          {passengers} passenger{passengers > 1 ? "s" : ""}
        </div>
      </div>

      <div className="summary-divider" />

      {/* PRICE SUMMARY */}
      <div className="summary-section">
        <div className="summary-label">Total</div>
        <div className="summary-value summary-highlight">
          {canCalculate && totalAmount > 0 ? (
            <>
              {totalAmount} €{" "}
              <span className="summary-muted">
                ({selectedCar.pricePerDay} € / day × {days} day
                {days > 1 ? "s" : ""})
              </span>
            </>
          ) : (
            <span className="summary-empty">
              Waiting for valid car, dates and driver age…
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default RentalSummary;