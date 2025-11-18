import React from "react";
import Reveal from "../Reveal";
import "../../styles/About/mission.css";

export default function Mission() {
  return (
    <section className="mission-section">
      <div className="container mission-container">

        {/* Our Mission */}
        <div className="mission-block">
          <Reveal>
            <h2 className="mission-title">Our Mission</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mission-text">
              Our mission is to empower oncology professionals with AI-driven, evidence-based
              clinical decision support that simplifies complex genomic interpretation and
              accelerates precision treatment planning.
            </p>
          </Reveal>
        </div>

        {/* What We Do */}
        <div className="mission-block">
          <Reveal>
            <h2 className="mission-title">What We Do</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mission-text">
              We integrate multi-omics data (WES, RNA-seq, CNV), clinical information, and
              biomedical knowledge bases into a unified decision pipeline. Using BioGPT, our
              system interprets genomic variants, retrieves evidence, and proposes therapy
              recommendations with full transparency.
            </p>
          </Reveal>
        </div>

        {/* Why It Matters */}
        <div className="mission-block">
          <Reveal>
            <h2 className="mission-title">Why It Matters</h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mission-text">
              Modern cancer care generates overwhelming genomic data. Clinicians face time
              pressure and fragmented resources. Our system bridges this gap by enabling clearer,
              faster, and more informed decisions, improving patient outcomes while supporting
              ethical, explainable AI practices.
            </p>
          </Reveal>
        </div>

      </div>
    </section>
  );
}
