import React from "react";
import SocialButtons from "./SocialButtons";

const LoginForm: React.FC = () => {
  return (
    <div className="auth-form w-100">
      <form style={{ width: "100%", maxWidth: 380 }}>
        <h3 className="mb-4 text-center">Login</h3>
        <input className="form-control mb-3" placeholder="Username" />
        <input className="form-control mb-2" placeholder="Password" type="password" />
        <p className="small text-muted mb-3">Forgot password?</p>
        <button className="btn btn-primary w-100 mb-3">Login</button>
        <p className="text-center small mb-2">or login with social platforms</p>
        <SocialButtons />
      </form>
    </div>
  );
};

export default LoginForm;
