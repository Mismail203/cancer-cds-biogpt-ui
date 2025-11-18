import React from "react";
import "../../styles/Home/platformpreview.css";
import Reveal from "../Reveal";

export default function PlatformPreview() {
  return (
    <section className="preview-section">
      <div className="container">
        <Reveal>
          <div className="preview-header">
            <h2>Clinician Dashboard Preview</h2>
            <p>
              A unified workspace where oncologists can review patient profiles, genomic variants,
              AI reasoning, and evidence-backed therapy options in one place.
            </p>
          </div>
        </Reveal>

        <div className="preview-grid">
          {/* Left: Main dashboard mock */}
          <Reveal delay={0}>
            <div className="preview-main card">
              <div className="preview-main-header">
                <div>
                  <h3>Patient Overview</h3>
                  <span className="preview-pill">ID: P-001 • NSCLC</span>
                </div>
                <span className="preview-status">Tumour Board Review</span>
              </div>

              <div className="preview-main-body">
                <div className="preview-column">
                  <h4>Clinical Snapshot</h4>
                  <ul>
                    <li>Age: 58 • ECOG: 1</li>
                    <li>Stage IV • Non-smoker</li>
                    <li>Family history: Breast, Lung</li>
                  </ul>

                  <h4>Key Variants</h4>
                  <div className="preview-tag-row">
                    <span className="preview-tag">EGFR L858R</span>
                    <span className="preview-tag">TP53 R273H</span>
                    <span className="preview-tag muted">CNV: MET amp</span>
                  </div>
                </div>

                <div className="preview-column">
                  <h4>BioGPT Reasoning (Summary)</h4>
                  <div className="preview-reasoning">
                    <p>
                      EGFR L858R is a sensitizing mutation in NSCLC. First-line EGFR TKIs
                      (e.g., osimertinib) show improved PFS and OS compared to chemotherapy.
                    </p>
                    <p className="preview-citations">
                      Evidence: OncoKB (Tier IA), NCCN NSCLC v3.2024, COSMIC.
                    </p>
                  </div>

                  <h4>Top Therapy Options</h4>
                  <div className="preview-table">
                    <div className="preview-row preview-row-header">
                      <span>Therapy</span>
                      <span>Tier</span>
                      <span>Line</span>
                    </div>
                    <div className="preview-row">
                      <span>Osimertinib</span>
                      <span className="tier tier-a">IA</span>
                      <span>1st line</span>
                    </div>
                    <div className="preview-row">
                      <span>Erlotinib</span>
                      <span className="tier tier-b">IB</span>
                      <span>1st line</span>
                    </div>
                    <div className="preview-row">
                      <span>Clinical trial (EGFR+MET)</span>
                      <span className="tier tier-c">II</span>
                      <span>2nd line</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Right: small supporting cards */}
          <div className="preview-side">
            <Reveal delay={120}>

              <div className="preview-card card">
                <h4>Evidence Trace</h4>
                <ul className="preview-list">
                  <li>OncoKB: EGFR L858R → Sensitizing (NSCLC)</li>
                  <li>ClinVar: Pathogenic variant</li>
                  <li>COSMIC: Frequent in lung adenocarcinoma</li>
                  <li>DrugBank: EGFR TKI binding profile</li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="preview-card card">
                <h4>Explainability Highlights</h4>
                <p className="preview-small">
                  • AI recommendation is grounded in curated sources. <br />
                  • Each suggestion exposes evidence tier, mechanism, and citations. <br />
                  • Clinician can accept, adjust, or reject the plan with rationale.
                </p>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="preview-card card">
                <h4>Intended Use</h4>
                <p className="preview-small">
                  Designed as a decision support tool for oncology teams to
                  streamline tumour board discussions, not to replace clinical judgement.
                </p>
              </div>
            </Reveal>
          </div>
        </div>

      </div>
    </section>
  );
}
