import React from "react";
import Reveal from "../Reveal";
import "../../styles/About/principles.css";

export default function Principles() {

  const pillars = [
    {
      icon: "🧠",
      title: "Explainability First (XAI)",
      text: "Every AI output includes transparent reasoning, evidence tiers, and citations to support clinical interpretation."
    },
    {
      icon: "📚",
      title: "Evidence-Centered Design",
      text: "Recommendations pull from trusted biomedical sources such as OncoKB, COSMIC, ClinVar, DrugBank, and peer-reviewed literature."
    },
    {
      icon: "🔐",
      title: "Ethical & Privacy-Safe",
      text: "Developed with strict adherence to GDPR and clinical research ethics, ensuring secure and responsible handling of genomic data."
    },
    {
      icon: "👨‍⚕️",
      title: "Clinician-Focused Workflow",
      text: "Designed with oncologists in mind — simple UI, rapid insights, and actionable information streamlined for tumour board decisions."
    }
  ];

  return (
    <section className="principles-section">
      <div className="container">
        <Reveal delay={100}>
        <h2 className="principles-title">Our Core Principles</h2>
        </Reveal>
        <Reveal delay={200}>
        <p className="principles-subtitle">
          The foundation guiding our AI-driven clinical decision support system.
        </p>
        </Reveal>
        <div className="principles-grid">
          {pillars.map((p, i) => (
            <Reveal key={i} delay={300 + i * 100}>
            <div key={i} className="principle-card">
              <div className="pillar-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
