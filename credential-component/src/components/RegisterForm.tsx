import React from "react";
import SocialButtons from "./SocialButtons";

const RegisterForm: React.FC = () => {
  return (
    <div className="auth-form w-100">
      <form style={{ width: "100%", maxWidth: 380 }}>
        <h3 className="mb-4 text-center">Registration</h3>
        <input className="form-control mb-3" placeholder="Username" />
        <input className="form-control mb-3" placeholder="Email" type="email" />
        <input className="form-control mb-3" placeholder="Password" type="password" />
        <button className="btn btn-primary w-100 mb-3">Register</button>
        <p className="text-center small mb-2">or register with social platforms</p>
        <SocialButtons />
      </form>
    </div>
  );
};

export default RegisterForm;
