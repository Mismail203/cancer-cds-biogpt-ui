import React from "react";
import Reveal from "../components/Reveal";
import "../styles/Contact/contact.css";
import Footer from "../components/Footer";

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault(); // for now just prevent reload
    // later: hook this to your PHP API
  };

  return (
    <>
      <div className="contact-page">
        <section className="contact-section">
          <div className="container">
            {/* Heading */}
            <Reveal>
              <h1 className="contact-title">Contact & Collaboration</h1>
            </Reveal>

            <Reveal delay={100}>
              <p className="contact-subtitle">
                This MSc research project explores an AI-driven Clinical Decision Support system
                for cancer genomics, powered by BioGPT. If you are a supervisor, clinician,
                researcher or reviewer and would like to discuss the project, feel free to reach out.
              </p>
            </Reveal>

            {/* Grid: form + info */}
            <div className="contact-grid">
              {/* Left: form */}
              <Reveal delay={140}>
                <div className="contact-card">
                  <h2>Send a Message</h2>
                  <form onSubmit={handleSubmit} className="contact-form">
                    <div className="form-row">
                      <label htmlFor="name">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Dr. Smith / Mirza Ismail Baig"
                        required
                      />
                    </div>

                    <div className="form-row">
                      <label htmlFor="email">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="you@example.com"
                        required
                      />
                    </div>

                    <div className="form-row">
                      <label htmlFor="role">Role / Affiliation</label>
                      <input
                        type="text"
                        id="role"
                        name="role"
                        placeholder="Oncologist, Researcher, Supervisor, Student…"
                      />
                    </div>

                    <div className="form-row">
                      <label htmlFor="message">Message</label>
                      <textarea
                        id="message"
                        name="message"
                        rows="5"
                        placeholder="How would you like to collaborate or what would you like to know?"
                        required
                      />
                    </div>

                    <button type="submit" className="btn contact-submit">
                      Send Message
                    </button>
                  </form>
                </div>
              </Reveal>

              {/* Right: project info */}
              <Reveal delay={180}>
                <div className="contact-card contact-info">
                  <h2>Project Details</h2>
                  <p>
                    <strong>Project:</strong> AI-Driven Clinical Decision Support System for Cancer Genomics
                  </p>
                  <p>
                    <strong>Programme:</strong> MSc Advanced Computer Science – Birmingham City University
                  </p>
                  <p>
                    <strong>Focus:</strong> BioGPT-powered reasoning over genomic variants, clinical context,
                    and oncology knowledge bases to support evidence-based therapy selection.
                  </p>

                  <hr />

                  <h3>Non-Clinical Use Disclaimer</h3>
                  <p className="contact-disclaimer">
                    This system is a research prototype developed for academic purposes. It is not a
                    certified medical device and must not be used to make real-world treatment decisions.
                    All outputs are intended for exploratory and educational use only.
                  </p>

                  <hr />

                  <h3>Supervision & Ethics</h3>
                  <p className="contact-meta">
                    The project follows university ethical guidelines, focuses on de-identified or public
                    datasets, and is designed as decision support for clinicians, not as an autonomous
                    decision-maker.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </>
  );
}
