import React, { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "../components/Reveal";
import Footer from "../components/Footer";
import "../styles/Auth/login.css";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("login submit", form);
  };

  return (
    <>
      <div className="auth-page">
        <div className="container auth-wrapper">
          <Reveal>
            <div className="auth-card">
              
              {/* Left: form */}
              <div className="auth-form-col">
                <h1 className="auth-title">Welcome back</h1>
                <p className="auth-subtitle">
                  Sign in to access the Cancer CDS — BioGPT clinician dashboard.
                </p>

                <form onSubmit={handleSubmit} className="auth-form">
                  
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

                  {/* Password + Eye Button */}
                  <div className="auth-field">
                    <div className="auth-field-label-row">
                      <label htmlFor="password">Password</label>
                      <Link to="#" className="auth-link">Forgot password?</Link>
                    </div>

                    <div className="password-wrapper">
                      <input
                        type={showPassword ? "text" : "password"}
                        id="password"
                        name="password"
                        value={form.password}
                        onChange={handleChange}
                        placeholder="••••••••"
                        required
                      />

                      <button
                        type="button"
                        className="eye-btn"
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        {showPassword ? "🙈" : "👁️"}
                      </button>
                    </div>
                  </div>

                  <button type="submit" className="btn auth-btn">
                    Sign In
                  </button>

                  <p className="auth-footer-text">
                    Don’t have an account?{" "}
                    <Link to="/register" className="auth-link">
                      Register
                    </Link>
                  </p>

                </form>
              </div>

              {/* Right Column */}
              <div className="auth-info-col">
                <h2>Research Prototype</h2>
                <p>
                  This login portal is part of an MSc research project on AI-driven clinical decision support.
                </p>
                <ul>
                  <li>BioGPT variant interpretation</li>
                  <li>Evidence-backed therapy suggestions</li>
                  <li>Explainable AI insights</li>
                </ul>
                <p className="auth-disclaimer">
                  Not for real-world clinical decisions. Research use only.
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
