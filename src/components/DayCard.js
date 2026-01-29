import React, { useState } from "react";

function DayCard({ dayData }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="card mb-3 shadow-sm">

      {/* Card Header */}
      <div
        className="card-header d-flex flex-column flex-sm-row justify-content-between align-items-start align-items-sm-center gap-2"
        style={{ cursor: "pointer" }}
        onClick={() => setOpen(!open)}
      >
        <strong className="text-break">
          Day {dayData.day} – {dayData.title}
        </strong>

        <span className="fs-6">
          {open ? "▲" : "▼"}
        </span>
      </div>

      {/* Card Body */}
      {open && (
        <div className="card-body">
          {dayData.schedule.map((item, index) => (
            <div key={index} className="mb-3">

              <h6 className="mb-1 d-flex flex-wrap align-items-center gap-2">
                <span>⏰ {item.time}</span>
                <span className="fw-normal">— {item.activity}</span>
              </h6>

              <p className="mb-0 text-muted text-break">
                {item.description}
              </p>

              {index !== dayData.schedule.length - 1 && <hr />}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DayCard
