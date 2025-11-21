import React, { useState } from "react";

export default function Auth({ onAuthSuccess }) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");

  const handleSubmit = () => {
    if (!email || !pass) {
      alert("Please enter email and password");
      return;
    }

    // In future this will be replaced with real Firebase/Auth API
    onAuthSuccess({ email });
  };

  return (
    <div className="onb-root">
      <div className="onb-card">
        <h1 className="onb-title">
          {isLogin ? "Welcome back ♚" : "Create your ChessMATE account ♟"}
        </h1>

        {/* Email */}
        <div className="onb-field">
          <label>Email</label>
          <input
            value={email}
            type="email"
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </div>

        {/* Password */}
        <div className="onb-field" style={{ marginTop: 14 }}>
          <label>Password</label>
          <input
            value={pass}
            type="password"
            onChange={(e) => setPass(e.target.value)}
            placeholder="••••••••"
          />
        </div>

        <button
          className="onb-next-btn"
          style={{ marginTop: 22 }}
          onClick={handleSubmit}
        >
          {isLogin ? "Log in →" : "Create account →"}
        </button>

        <p style={{ marginTop: 16, textAlign: "center", fontSize: 14 }}>
          {isLogin ? (
            <>
              New here?{" "}
              <span
                className="link"
                onClick={() => setIsLogin(false)}
              >
                Create an account
              </span>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <span
                className="link"
                onClick={() => setIsLogin(true)}
              >
                Log in
              </span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
