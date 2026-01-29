import React, { useState } from "react";

export default function Signup() {
  const [show, setShow] = useState(false);

  return (
    <main className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-sm-8 col-md-6 col-lg-4">

          <form className="card p-4 shadow-sm">
            <h2 className="text-center mb-4">Sign Up</h2>

            <div className="mb-3">
              <input
                type="email"
                className="form-control"
                placeholder="Email"
              />
            </div>

            {/* Password with toggle */}
            <div className="mb-3 position-relative">
              <input
                type={show ? "text" : "password"}
                className="form-control"
                placeholder="Password"
              />

              <button
                type="button"
                className="btn btn-sm btn-outline-secondary position-absolute top-50 end-0 translate-middle-y me-2"
                onClick={() => setShow(!show)}
                aria-label="Toggle password visibility"
              >
                👁
              </button>
            </div>

            <div className="d-grid">
              <button className="btn btn-primary">
                Register
              </button>
            </div>
          </form>

        </div>
      </div>
    </main>
  );
}
