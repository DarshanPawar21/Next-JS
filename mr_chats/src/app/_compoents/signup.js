"use client"
import "./signup.css";

export default function Signup() {
  console.log("signup called !");
  return (
    <div className="form-layer">
      <h2 className="form-title">Create Account</h2>
      <form>
        <div className="mb-3">
          <label htmlFor="signUpName" className="form-label">Name:</label>
          <input type="text" className="form-control" id="signUpName" aria-describedby="emailHelp" />
        </div>
        <div className="mb-3">
          <label htmlFor="signUpEmail" className="form-label">Email address</label>
          <input type="email" className="form-control" id="signUpEmail" aria-describedby="emailHelp" />
        </div>
        <div className="mb-3">
          <label htmlFor="signUpPassword" className="form-label">Password</label>
          <input type="password" className="form-control" id="signUpPassword" />
        </div>
        <div className="mb-3">
          <label htmlFor="signUpPhone" className="form-label">Phone</label>
          <input type="tel" className="form-control" id="signUpPhone" />
        </div>
        <div className="mb-3">
          <label htmlFor="signUpConfirmPassword" className="form-label">Confirm Password</label>
          <input type="password" className="form-control" id="signUpConfirmPassword" />
        </div>
        <div className="mb-3 form-check">
          <input type="checkbox" className="form-check-input" id="exampleCheck1" />
          <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
        </div>
        <button type="submit" className="signup-btn">
          <span>Create Account</span>
        </button>
      </form>
    </div>
  );
}