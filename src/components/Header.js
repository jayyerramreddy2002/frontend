import React from "react";
import { useNavigate } from "react-router-dom";

export default function Header() {
  const navigate = useNavigate();

  return (
    <header className="container-fluid border-bottom py-3">
      <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
        
        {/* App Title */}
        <h1 className="m-0 fs-3 text-center text-md-start">
          ✈️ Easy Plan
        </h1>

        {/* Auth Buttons */}
        <div className="d-flex gap-2">
          <button
            className="btn btn-outline-primary"
            aria-label="Login"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            className="btn btn-primary"
            aria-label="Sign Up"
            onClick={() => navigate("/signup")}
          >
            Sign Up
          </button>
        </div>

      </div>
    </header>
  );
}
