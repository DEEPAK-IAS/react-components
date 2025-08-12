import { useState } from "react";
import "../styles/auth.css";
import LoginForm from "./LoginForm";
import RegisterForm from "./RegisterForm";
import AuthPanel from "./AuthPanel";

const AuthContainer = () => {
  const [isRight, setIsRight] = useState(false); // false = login active, true = register active

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 position-relative">
      <div className="container shadow shadow-lg rounded-5 p-0 bg-white text-dark d-flex flex-column flex-md-row auth-container z-1 position-relative">
        
        {/* Login Form */}
        <div className={`form-wrapper login-form ${!isRight ? "active-form" : "inactive-form"}`}>
          <LoginForm />
        </div>

        {/* Register Form */}
        <div className={`form-wrapper register-form ${isRight ? "active-form" : "inactive-form"}`}>
          <RegisterForm />
        </div>

        {/* Auth Panel */}
        <AuthPanel isRight={isRight} setIsRight={setIsRight} />
      </div>
    </div>
  );
};

export default AuthContainer;