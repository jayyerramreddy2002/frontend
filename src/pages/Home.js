import React, { useState, useCallback } from "react";
import Header from "../components/Header";
import PlannerForm from "../components/PlannerForm";
import Itinerary from "../components/Itinerary";
import Chatbot from "../components/Chatbot/chatbot";

export default function Home() {
  const [tripData, setTripData] = useState(null);

  const handleGenerate = useCallback((data) => {
    setTripData(data);
  }, []);

  return (
    <>
      {/* Header stays full-width */}
      <Header />

      {/* Main content wrapper */}
      <div className="container-fluid container-md mt-3">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-10 col-xl-8">
            {!tripData ? (
              <PlannerForm onGenerate={handleGenerate} />
            ) : (
              <Itinerary
                tripData={tripData}
                onBack={() => setTripData(null)}
              />
            )}
          </div>
        </div>
      </div>

      {/* Chatbot stays accessible on all screen sizes */}
      <Chatbot onGenerate={handleGenerate} />
    </>
  );
}
