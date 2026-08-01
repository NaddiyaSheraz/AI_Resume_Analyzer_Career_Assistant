import React, { useState } from "react";
import { Eye, EyeOff, Lock, CheckCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "../css/resetpassword.css";

export default function ResetPassword() {
  const navigate = useNavigate();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 8) {
      alert("Password must be at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    setSuccess(true);

    setTimeout(() => {
      navigate("/");
    }, 2500);
  };

  if (success) {
    return (
      <div className="reset-container">
        <div className="success-card">
          <CheckCircle size={60} color="#10A37F" />
          <h2>Password Updated</h2>
          <p>Your password has been changed successfully.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="reset-container" style={{ background: " #1E293B !important"  }} >
      <form className="reset-form" onSubmit={handleSubmit} style={{ background: " #f4f8fe"  }}>

        <h2 style={{color: "#2563eb!important;"}}>Reset Password</h2>

        <p>Create a new secure password.</p>

        <div className="input-box">
          <Lock size={18} />

          <input
            type={showPassword ? "text" : "password"}
            placeholder="New Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <div className="input-box">
          <Lock size={18} />

          <input
            type={showConfirm ? "text" : "password"}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowConfirm(!showConfirm)}
          >
            {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        <button className="reset-btn">
          Reset Password
        </button>

      </form>
    </div>
  );
}