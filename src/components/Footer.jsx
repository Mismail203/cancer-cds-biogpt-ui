import React from "react";
import { Link } from "react-router-dom";
import logo from "../images/logo.png";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">

        {/* Column 1: Brand */}
        <div className="footer-col">
          <div className="footer-brand">
            <img src={logo} alt="Logo" className="footer-logo" />
            <h3>Cancer CDS — BioGPT</h3>
          </div>
          <p className="footer-desc">
            AI-driven clinical decision support system for precision oncology, powered by 
            BioGPT and evidence-based knowledge sources.
          </p>
        </div>

        {/* Column 2: Navigation */}
        <div className="footer-col">
          <h4>Navigation</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </ul>
        </div>

        {/* Column 3: Knowledge Sources */}
        <div className="footer-col">
          <h4>Knowledge Sources</h4>
          <ul>
            <li>OncoKB</li>
            <li>ClinVar</li>
            <li>COSMIC</li>
            <li>DrugBank</li>
          </ul>
        </div>

        {/* Column 4: Legal */}
        <div className="footer-col">
          <h4>Compliance</h4>
          <ul>
            <li>GDPR Safe</li>
            <li>HIPAA Concepts</li>
            <li>Privacy & Data Use</li>
            <li>Research Use Only</li>
          </ul>
        </div>

      </div>

      {/* Bottom strip */}
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Cancer CDS — BioGPT. All rights reserved.</p>
        <p className="footer-small">For research & academic use only. Not a diagnostic tool.</p>
      </div>
    </footer>
  );
}
