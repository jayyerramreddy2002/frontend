import React from "react";

export default function Login() {
  return (
    <main className="container-fluid min-vh-100 d-flex align-items-center justify-content-center">
      <div className="row w-100 justify-content-center">
        <div className="col-12 col-sm-8 col-md-6 col-lg-4">

          <form className="card p-4 shadow-sm">
            <h2 className="text-center mb-4">Login</h2>

            <div className="mb-3">
              <input
                className="form-control"
                placeholder="Username"
              />
            </div>

            <div className="mb-3">
              <input
                type="password"
                className="form-control"
                placeholder="Password"
              />
            </div>

            <div className="d-grid">
              <button className="btn btn-primary">
                Login
              </button>
            </div>
          </form>

        </div>
      </div>
    </main>
  );
}
