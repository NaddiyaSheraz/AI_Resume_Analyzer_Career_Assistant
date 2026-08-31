// function Login() {
//   return <h1>Profile Page</h1>;
// }

// export default Login;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, ScanLine } from "lucide-react";
import "../css/login.css";

export default function Login() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Backend API yahan connect hogi

    navigate("/dashboard");
  };

  return (
    <div className="login-container">

      <div className="left-side">

        <div className="logo">
          <ScanLine />
          ResumeIQ
        </div>

        <h1>
          Welcome Back
        </h1>

        <p>
          Login and continue improving your resume with AI.
        </p>

      </div>

      <div className="right-side">

        <form onSubmit={handleSubmit} className="login-form">

          <h2>Sign In</h2>

          <div className="input-box">
            <Mail className="mail" size={18}/>
            <input
              type="email"
              placeholder="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="input-box">
            <Lock className="mail" size={18}/>
            <input
              type={showPassword ? "text":"password"}
              placeholder="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
            />

            <button
              type="button"
              onClick={()=>setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="mail" size={18}/> : <Eye className="mail" size={18}/>}
            </button>

          </div>

          <div className="login-options">

            <label className="remLeb">
              <input type="checkbox" className="rem"/>
              Remember me
            </label>

            <Link to="/forgot-password">
              Forgot Password?
            </Link>

          </div>

          <button className="login-btn">
            Login
          </button>

          <p className="signup-link">
            Don't have an account?
            <Link to="/signup"> Sign Up</Link>
          </p>

        </form>

      </div>

    </div>
  );
}