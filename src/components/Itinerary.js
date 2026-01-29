import React from "react";
import itineraryData from "../data/itineraryData";
import DayCard from "./DayCard";

function Itinerary({ tripData, onBack }) {
  // show only required number of days
  const selectedDays = itineraryData.slice(0, tripData.days);

  return (
    <div className="container-fluid px-0 px-md-3">

      {/* Title */}
      <h2 className="text-center mb-4 text-break">
        Trip to <span className="fw-semibold">{tripData.destination}</span>
      </h2>

      {/* Day Cards */}
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-8">
          {selectedDays.map((dayObj) => (
            <DayCard key={dayObj.day} dayData={dayObj} />
          ))}
        </div>
      </div>

      {/* Back Button */}
      <div className="d-flex justify-content-center mt-4">
        <button
          className="btn btn-secondary px-4"
          onClick={onBack}
        >
          Back to Planner
        </button>
      </div>
    </div>
  );
}

export default Itinerary;
