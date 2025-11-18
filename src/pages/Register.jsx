import React, { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import "../styles/Auth/register.css";
import Footer from "../components/Footer";

export default function Register() {
  const [form, setForm] = useState({
    role: "",
    otherRole: "",
    name: "",
    dob: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const finalRole =
      form.role === "other" ? form.otherRole.trim() : form.role;

    // basic front-end check example
    if (form.password !== form.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    const payload = {
      ...form,
      role: finalRole,
    };

    console.log("register submit", payload);
    // TODO: send payload to your PHP backend (via fetch/axios)
  };

  return (
    <>
    <div className="auth-page">
      <div className="container auth-wrapper">

        <Reveal>
          <div className="auth-card register-card">
            {/* Left: form */}
            <div className="auth-form-col">
              <h1 className="auth-title">Create an account</h1>
              <p className="auth-subtitle">
                Set up access to the Cancer CDS — BioGPT research portal based on your role.
              </p>

              <form onSubmit={handleSubmit} className="auth-form">

                {/* Role selection */}
                <div className="auth-field">
                  <label htmlFor="role">Role</label>
                  <select
                    id="role"
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select your role</option>
                    <option value="Student">Student</option>
                    <option value="Supervisor">Supervisor</option>
                    <option value="Researcher">Researcher</option>
                    <option value="Doctor">Doctor / Clinician</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                {form.role === "other" && (
                  <div className="auth-field">
                    <label htmlFor="otherRole">Specify other role</label>
                    <input
                      type="text"
                      id="otherRole"
                      name="otherRole"
                      value={form.otherRole}
                      onChange={handleChange}
                      placeholder="e.g. Data Scientist, Bioinformatician"
                      required
                    />
                  </div>
                )}

                {/* Name */}
                <div className="auth-field">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    required
                  />
                </div>

                {/* DOB */}
                <div className="auth-field">
                  <label htmlFor="dob">Date of Birth</label>
                  <input
                    type="date"
                    id="dob"
                    name="dob"
                    value={form.dob}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Email */}
                <div className="auth-field">
                  <label htmlFor="email">Email address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    required
                  />
                </div>

                {/* Password */}
                <div className="auth-field">
                  <label htmlFor="password">Password</label>
                  <div className="password-wrapper">
                    <input
                      type={showPassword ? "text" : "password"}
                      id="password"
                      name="password"
                      value={form.password}
                      onChange={handleChange}
                      placeholder="Create a strong password"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="auth-field">
                  <label htmlFor="confirmPassword">Confirm Password</label>
                  <div className="password-wrapper">
                    <input
                      type={showConfirm ? "text" : "password"}
                      id="confirmPassword"
                      name="confirmPassword"
                      value={form.confirmPassword}
                      onChange={handleChange}
                      placeholder="Re-type your password"
                      required
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowConfirm((v) => !v)}
                      aria-label={showConfirm ? "Hide password" : "Show password"}
                    >
                      {showConfirm ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>

                <button type="submit" className="btn auth-btn">
                  Create Account
                </button>

                <p className="auth-footer-text">
                  Already have an account?{" "}
                  <Link to="/login" className="auth-link">
                    Sign in
                  </Link>
                </p>
              </form>
            </div>

            {/* Right: info */}
            <div className="auth-info-col register-info">
              <h2>Role-based access</h2>
              <p>
                Different roles (student, supervisor, researcher, doctor) may see different
                views of the system as the project evolves — from dashboards to analytics and
                explainability summaries.
              </p>
              <ul>
                <li>Supervisors & researchers: evaluate AI outputs</li>
                <li>Clinicians: explore decision support scenarios</li>
                <li>Students: learn from multi-omics + XAI workflows</li>
              </ul>
              <p className="auth-disclaimer">
                This registration form is for research and demonstration purposes only. Accounts are
                not intended for use with real patient identities.
              </p>
            </div>
          </div>
        </Reveal>

      </div>
    </div>
    <Footer />
    </>
  );
}
