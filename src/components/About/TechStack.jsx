import React from "react";
import Reveal from "../Reveal";
import "../../styles/About/techstack.css";

export default function TechStack() {
  return (
    <section className="tech-section">
      <div className="container">

        <Reveal>
          <h2 className="tech-title">Technology Stack & Architecture Layers</h2>
        </Reveal>

        <Reveal delay={100}>
          <p className="tech-subtitle">
            The Cancer CDS — BioGPT platform combines a modern web interface, secure backend
            services, and an AI microservice powered by BioGPT and biomedical knowledge bases.
          </p>
        </Reveal>

        {/* Layer 1 – Frontend */}
        <Reveal delay={140}>
          <div className="tech-layer">
            <h3>Frontend – Clinician Dashboard</h3>
            <p>
              Responsive web interface where oncologists review patient summaries, genomic
              variants, AI reasoning and evidence-backed therapy options.
            </p>
            <div className="tech-tags">
              <span>⚛️ React.js</span>
              <span>📊 Recharts / Chart.js</span>
              <span>🎨 Custom UI components</span>
              <span>📱 Responsive design</span>
            </div>
          </div>
        </Reveal>

        {/* Layer 2 – Backend */}
        <Reveal delay={180}>
          <div className="tech-layer">
            <h3>Backend – Application & Data Layer</h3>
            <p>
              Handles authentication, user roles, API routing, and secure persistence of patient
              profiles, variant records, and audit logs.
            </p>
            <div className="tech-tags">
              <span>🐘 PHP (Core / Laravel)</span>
              <span>🗄️ MySQL</span>
              <span>🔐 Auth & role-based access</span>
              <span>📡 RESTful APIs</span>
            </div>
          </div>
        </Reveal>

        {/* Layer 3 – AI & Knowledge Bases */}
        <Reveal delay={220}>
          <div className="tech-layer">
            <h3>AI Engine & Biomedical Knowledge</h3>
            <p>
              A Python microservice that orchestrates BioGPT reasoning, variant annotation,
              and evidence retrieval from trusted oncology resources.
            </p>
            <div className="tech-tags">
              <span>🤖 FastAPI / Flask</span>
              <span>🧠 BioGPT</span>
              <span>🧬 OncoKB • COSMIC • ClinVar</span>
              <span>💊 DrugBank / trial registries</span>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
