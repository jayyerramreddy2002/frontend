import React, { useState } from "react";

export default function PlannerForm({ onGenerate }) {
  const [form, setForm] = useState({
    destination: "",
    travelType: "",
    transport: "",
    interest: "",
    budget: "",
    days: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = () => {
    if (!form.destination || form.days <= 0) {
      alert("Enter valid destination & days");
      return;
    }
    onGenerate({ ...form, days: Number(form.days) });
  };

  return (
    <main className="container-fluid container-md mt-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-10 col-xl-8">

          {/* Destination */}
          <div className="card mb-3 p-3">
            <h5 className="mb-2">Destination</h5>
            <input
              name="destination"
              className="form-control"
              placeholder="Enter destination"
              onChange={handleChange}
            />
          </div>

          {/* Travel preferences */}
          <div className="card mb-3 p-3">
            <div className="row g-3">
              <div className="col-12 col-md-4">
                <select
                  name="travelType"
                  className="form-select"
                  onChange={handleChange}
                >
                  <option value="">Travel Type</option>
                  <option>Solo</option>
                  <option>Family</option>
                  <option>Friends</option>
                </select>
              </div>

              <div className="col-12 col-md-4">
                <select
                  name="transport"
                  className="form-select"
                  onChange={handleChange}
                >
                  <option value="">Transport</option>
                  <option>Bus</option>
                  <option>Car</option>
                  <option>Bike</option>
                </select>
              </div>

              <div className="col-12 col-md-4">
                <select
                  name="interest"
                  className="form-select"
                  onChange={handleChange}
                >
                  <option value="">Interest</option>
                  <option>Nature</option>
                  <option>Food</option>
                  <option>Popular Places</option>
                </select>
              </div>
            </div>
          </div>

          {/* Budget & Days */}
          <div className="card mb-4 p-3">
            <div className="row g-3">
              <div className="col-12 col-md-6">
                <input
                  name="budget"
                  type="number"
                  className="form-control"
                  placeholder="Budget"
                  onChange={handleChange}
                />
              </div>

              <div className="col-12 col-md-6">
                <input
                  name="days"
                  type="number"
                  className="form-control"
                  placeholder="Days"
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="d-grid d-md-flex justify-content-md-center">
            <button
              className="btn btn-primary px-5"
              onClick={submit}
            >
              Generate Trip Plan
            </button>
          </div>

        </div>
      </div>
    </main>
  );
}
