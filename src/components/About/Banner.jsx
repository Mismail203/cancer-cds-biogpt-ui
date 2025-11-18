import React from "react";
import "../../styles/About/banner.css";
import aboutBanner from "../../images/about-banner.png";

export default function Banner() {
    return (
        <div className="about-page">
            {/* ===== Banner Section ===== */}
            <section
                className="about-banner"
                style={{
                    backgroundImage: `url(${aboutBanner})`
                }}
            >
            </section>
        </div>
    );
}
