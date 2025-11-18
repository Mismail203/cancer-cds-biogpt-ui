import React from "react";
import "../../styles/Home/howitworks.css";
import Reveal from "../Reveal";

export default function HowItWorks() {
  const steps = [
    {
      title: "1. Data Intake",
      desc: "Upload patient genomic variants (WES, RNA-seq, CNV) and clinical notes securely.",
      icon: "📥"
    },
    {
      title: "2. AI Reasoning",
      desc: "BioGPT analyzes variants and retrieves evidence from OncoKB, ClinVar, COSMIC, and DrugBank.",
      icon: "🧠"
    },
    {
      title: "3. Recommendation Engine",
      desc: "The system generates targeted therapy suggestions with tiered evidence and citations.",
      icon: "🎯"
    },
    {
      title: "4. Clinician Review",
      desc: "Doctors review AI-backed insights and finalize treatment decisions.",
      icon: "👨‍⚕️"
    }
  ];

  return (
    <section className="how-section">
      <div className="container">
        <Reveal key="how-header" delay={50}>
          <h2 className="how-title">How Our System Works</h2>
          <p className="how-subtitle">
            From patient data to actionable, evidence-backed precision oncology recommendations.
          </p>
        </Reveal>

        <div className="how-grid">
          {steps.map((step, index) => (
            <Reveal key={index} delay={index * 120}>
              <div className="how-card">
                <div className="how-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
}
