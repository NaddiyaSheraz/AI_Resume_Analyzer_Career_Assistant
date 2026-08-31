// Signuppage · JSX

import React, { useState } from "react";
import "../css/signup.css";
import { Eye, EyeOff, User, Mail, Lock, CheckCircle2, AlertCircle, ScanLine } from "lucide-react";
 
export default function SignupPage() {
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
 
  const validateField = (name, value) => {
    switch (name) {
      case "fullName":
        if (!value.trim()) return "Enter your full name.";
        if (value.trim().length < 2) return "Name looks too short.";
        return "";
      case "email":
        if (!value.trim()) return "Enter your email.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return "Enter a valid email address.";
        return "";
      case "password":
        if (!value) return "Create a password.";
        if (value.length < 8) return "Use at least 8 characters.";
        if (!/[A-Z]/.test(value) || !/[0-9]/.test(value))
          return "Add an uppercase letter and a number.";
        return "";
      case "confirmPassword":
        if (!value) return "Confirm your password.";
        if (value !== form.password) return "Passwords don't match.";
        return "";
      default:
        return "";
    }
  };
 
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...form, [name]: value };
    setForm(updated);
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
    }
    if (name === "password" && touched.confirmPassword) {
      setErrors((prev) => ({
        ...prev,
        confirmPassword: validateField("confirmPassword", updated.confirmPassword),
      }));
    }
  };
 
  const handleBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validateField(name, value) }));
  };
 
  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    Object.keys(form).forEach((key) => {
      newErrors[key] = validateField(key, form[key]);
    });
    setErrors(newErrors);
    setTouched({ fullName: true, email: true, password: true, confirmPassword: true });
 
    const hasErrors = Object.values(newErrors).some((err) => err);
    if (!hasErrors) {
      setSubmitted(true);
    }
  };
 
  const passwordStrength = (() => {
    const p = form.password;
    if (!p) return 0;
    let score = 0;
    if (p.length >= 8) score++;
    if (/[A-Z]/.test(p)) score++;
    if (/[0-9]/.test(p)) score++;
    if (/[^A-Za-z0-9]/.test(p)) score++;
    return score;
  })();
 
  const strengthLabel = ["Too weak", "Weak", "Fair", "Good", "Strong"][passwordStrength];
  const strengthColor = ["#475569", "#EF4444", "#F59E0B", "#22D3EE", "#34D399"][passwordStrength];
 
  if (submitted) {
    return (
      <div className="ara-root ara-center">
        {/* <style>{css}</style> */}
        <div className="ara-success-card">
          <div className="ara-success-icon">
            <CheckCircle2 size={32} color="#0B1120" />
          </div>
          <h2>Account created</h2>
          <p>Welcome aboard, {form.fullName.split(" ")[0]}. Your workspace is ready to analyze your first resume.</p>
          <button className="ara-btn" onClick={() => setSubmitted(false)}>
            Back to sign up
          </button>
        </div>
      </div>
    );
  }
 
  return (
    <div className="ara-root cons">
      {/* <style>{css}</style> */}
 
      <div className="ara-panel ara-panel-left">
        <div className="ara-brand">
          <div className="ara-logo">
            <ScanLine size={20} color="#0B1120" />
          </div>
          <span>ResumeIQ</span>
        </div>
 
        <div className="ara-hero">
          <h1>
            Your resume,
            <br />
            read like a recruiter.
            <br />
            <span className="ara-gradient-text">Scored like an engineer.</span>
          </h1>
          <p>
            ResumeIQ scans every line of your resume against real job descriptions,
            flags gaps, and tells you exactly what to fix before a human ever sees it.
          </p>
        </div>
 
        <div className="ara-scan-card" aria-hidden="true">
          <div className="ara-scan-line" />
          <div className="ara-scan-row" style={{ width: "88%" }} />
          <div className="ara-scan-row" style={{ width: "64%" }} />
          <div className="ara-scan-row" style={{ width: "76%" }} />
          <div className="ara-scan-row ara-scan-row-accent" style={{ width: "40%" }} />
          <div className="ara-scan-tag">Match score: 87%</div>
        </div>
 
        <div className="ara-stats">
          <div>
            <strong>50k+</strong>
            <span>resumes analyzed</span>
          </div>
          <div>
            <strong>3.2x</strong>
            <span>more interview callbacks</span>
          </div>
          <div>
            <strong>&lt;60s</strong>
            <span>average scan time</span>
          </div>
        </div>
      </div>
 
      <div className="ara-panel ara-panel-right">
        <form className="ara-form" onSubmit={handleSubmit} noValidate>
          <div className="ara-form-header">
            <h2>Create your account</h2>
            <p>Start turning applications into interviews.</p>
          </div>
 
          <Field
            label="Full name"
            name="fullName"
            type="text"
            placeholder="Amina Khan"
            icon={<User className="inputFie" size={17} />}
            value={form.fullName}
            error={touched.fullName && errors.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
          />
 
          <Field
            label="Email address"
            name="email"
            type="email"
            placeholder="you@example.com"
            icon={<Mail className="inputFie" size={17} />}
            value={form.email}
            error={touched.email && errors.email}
            onChange={handleChange}
            onBlur={handleBlur}
          />
 
          <Field
            label="Password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="At least 8 characters"
            icon={<Lock className="inputFie" size={17} />}
            value={form.password}
            error={touched.password && errors.password}
            onChange={handleChange}
            onBlur={handleBlur}
            endAdornment={
              <button
                type="button"
                className="ara-eye-btn"
                onClick={() => setShowPassword((s) => !s)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="inputFie" size={17} /> : <Eye className="inputFie" size={17} />}
              </button>
            }
          />
 
          {form.password && (
            <div className="ara-strength">
              <div className="ara-strength-track">
                <div
                  className="ara-strength-fill"
                  style={{
                    width: `${(passwordStrength / 4) * 100}%`,
                    background: strengthColor,
                  }}
                />
              </div>
              <span style={{ color: strengthColor }}>{strengthLabel}</span>
            </div>
          )}
 
          <Field
            label="Confirm password"
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Re-enter your password"
            icon={<Lock className="inputFie" size={17} />}
            value={form.confirmPassword}
            error={touched.confirmPassword && errors.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            endAdornment={
              <button
                type="button"
                className="ara-eye-btn"
                onClick={() => setShowConfirmPassword((s) => !s)}
                aria-label={showConfirmPassword ? "Hide password" : "Show password"}
              >
                {showConfirmPassword ? <EyeOff className="inputFie" size={17} /> : <Eye className="inputFie" size={17} />}
              </button>
            }
          />
 
          <button type="submit" className="ara-btn">
            Create account
          </button>
 
          <p className="ara-login-link">
            Already have an account? <a href="/login">Log in</a>
          </p>
        </form>
      </div>
    </div>
  );
}
 
function Field({ label, name, type, placeholder, icon, value, error, onChange, onBlur, endAdornment }) {
  return (
    <div className="ara-field">
      <label htmlFor={name}>{label}</label>
      <div className={`ara-input-wrap ${error ? "ara-input-error" : ""}`}>
        <span className="ara-input-icon">{icon}</span>
        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          autoComplete="off"
        />
        {endAdornment}
      </div>
      {error && (
        <div className="ara-error-msg">
          <AlertCircle size={13} />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}
