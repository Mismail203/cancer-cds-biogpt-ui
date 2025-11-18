import React from "react";
import "../../styles/Home/keyfeatures.css";
import Reveal from "../Reveal";

export default function KeyFeatures() {

  const features = [
    {
      icon: "🔍",
      title: "Explainable AI (XAI)",
      text: "BioGPT provides transparent reasoning with evidence citations, ensuring clinicians understand every recommendation."
    },
    {
      icon: "🧬",
      title: "Multi-Omics Support",
      text: "Supports WES, RNA-seq, and CNV data to deliver a comprehensive molecular-level interpretation."
    },
    {
      icon: "📚",
      title: "Evidence-Backed Decisions",
      text: "Integrates OncoKB, ClinVar, COSMIC, and DrugBank for validated, real-world therapy insights."
    },
    {
      icon: "🔐",
      title: "Secure & GDPR-Compliant",
      text: "Patient genomic data is handled with strict privacy controls, encryption, and compliance standards."
    },
    {
      icon: "📊",
      title: "Clinician-Friendly Dashboard",
      text: "Designed for oncologists, the interface highlights actionable findings, evidence tiers, and treatment pathways."
    },
    {
      icon: "⚡",
      title: "Real-Time Inference",
      text: "Fast processing of patient profiles using optimized AI pipelines and cloud-ready architecture."
    }
  ];

  return (
    <section className="features-section">
      <div className="container">

        <Reveal>
          <h2 className="features-title">Key Features</h2>
        </Reveal>

        <Reveal delay={150}>
          <p className="features-subtitle">Designed for precision oncology…</p>
        </Reveal>

        <div className="features-grid">
          {features.map((f, i) => (
            <Reveal key={i} delay={i * 120}>
              <div className="feature-card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>


      </div>
    </section>
  );
}
