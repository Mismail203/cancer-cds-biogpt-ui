import React from "react";
import "../../styles/Home/systemdiagram.css";
import flowchart from "../../images/flowchart.png";
import Reveal from "../Reveal";

export default function SystemDiagram() {
  return (
    <section className="diagram-section">
      <div className="container">
        <Reveal>
          <h2 className="diagram-title">System Architecture & Data Flow</h2>
        </Reveal>
        <Reveal delay={150}>
          <p className="diagram-subtitle">
            A modular AI-driven decision support pipeline connecting genomic data, clinical information,
            biomedical knowledge bases, and BioGPT reasoning.
          </p>
        </Reveal>


        <div className="diagram-wrapper">
          <img src={flowchart} alt="System Workflow Diagram" className="diagram-image" />
        </div>


        <p className="diagram-caption">
          Figure: End-to-end workflow of the Cancer Genomics Clinical Decision Support System.
        </p>
      </div>
    </section>
  );
}
