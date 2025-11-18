import React from "react";
import Reveal from "../Reveal";
import "../../styles/Home/teamsection.css";

export default function TeamSection() {

    const team = [
        {
            name: "Rasheed Mohammad",
            role: "Lecturer in Computer Science",
            dept: "Computing & Data Science",
            email: "Rasheed.Mohammad@bcu.ac.uk",
            img: "https://i1.rgstatic.net/ii/profile.image/977773506068480-1610130778666_Q512/Rasheed-Nassr.jpg"
        },
        {
            name: "Mirza Ismail Baig",
            role: "MSc Advanced Computer Science",
            dept: "Birmingham City University",
            email: "mirzaismail.baig@mail.bcu.ac.uk",
            img: "https://ismailportfolio.faithdiscipline.org.uk/assets/images/ismailbg.png"
        }
    ];

    return (
        <section className="team-section">
            <div className="container">

                <div className="team-main-card">

                    <Reveal>
                        <h2 className="team-title">Meet the Team Behind the Project</h2>
                    </Reveal>

                    <Reveal delay={120}>
                        <p className="team-subtitle">
                            Guided by academic expertise and driven by innovation to advance precision oncology.
                        </p>
                    </Reveal>

                    {/* MAIN CARD WRAPPER */}
                    <Reveal delay={150}>
                        <div className="team-grid">
                            {team.map((member, i) => (
                                <div key={i} className="team-card">
                                    <div className="team-img-wrapper">
                                        <img src={member.img} alt={member.name} className="team-img" />
                                    </div>

                                    <h3 className="team-name">{member.name}</h3>
                                    <p className="team-role">{member.role}</p>
                                    <p className="team-dept">{member.dept}</p>

                                    <a href={`mailto:${member.email}`} className="team-email">
                                        {member.email}
                                    </a>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>

            </div>
        </section>
    );
}
