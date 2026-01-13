import { useState } from "react";
import Login from "./Login";
import Register from "./Register";

function Auth({ onLogin }) {
  const [mode, setMode] = useState("login");

  return (
    <div className="auth-page">
      <div className="auth-card">
        <img src="/images/logo.png" className="auth-logo" />

        {mode === "login" ? (
          <>
            <Login onLogin={onLogin} />
            <p className="auth-switch">
              Don’t have an account?{" "}
              <span onClick={() => setMode("register")}>Register</span>
            </p>
          </>
        ) : (
          <>
            <Register />
            <p className="auth-switch">
              Already have an account?{" "}
              <span onClick={() => setMode("login")}>Login</span>
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export default Auth;
