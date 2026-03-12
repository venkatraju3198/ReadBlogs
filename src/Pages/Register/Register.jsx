import React from "react";
import "./Register.css";

const Register = () => {
  return (
    <div className="Register-Page">
      <form className="Register-Form d-flex flex-column row-gap-2 justify-content-center">
        <h1>Please Register</h1>
        <div class="mb-3">
          <label for="exampleInputName" class="form-label">
            Name
          </label>
          <input
            type="text"
            class="form-control"
            id="exampleInputName"
            aria-describedby="NameHelp"
          />
        </div>
        <div class="mb-3">
          <label for="exampleInputPhone" class="form-label">
            Phone Number
          </label>
          <input
            type="tel"
            class="form-control"
            id="exampleInputPhone"
            aria-describedby="PhoneHelp"
          />
        </div>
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
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default Register;
