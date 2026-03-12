import React from "react";
import "./Login.css";

const Login = () => {
  return (
    <div className="Login-Page">
      <form className="Login-Form d-flex flex-column row-gap-2 justify-content-center">
        <h1>Please Login</h1>
        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">
            Email address
          </label>
          <input
            type="email"
            class="form-control"
            id="exampleInputEmail1"
            aria-describedby="emailHelp"
          />
        </div>
        <div class="mb-3">
          <label for="exampleInputPassword1" class="form-label">
            Password
          </label>
          <input
            type="password"
            class="form-control"
            id="exampleInputPassword1"
          />
        </div>

        <button type="submit" class="btn btn-primary w-100">
          Submit
        </button>
      </form>
    </div>
  );
};

export default Login;
