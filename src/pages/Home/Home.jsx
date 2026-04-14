import React from "react";
import "./Home.css";
import NavBar from "../../components/NavBar/NavBar.jsx";
import { Link } from "react-router-dom";

function Home() {
    return (
        <>
            <NavBar />

            <div className="home">
                <section className="hero">
                    <div className="hero-content">

                        {/* TEXT */}
                        <div className="hero-text">
                            <h1>
                                Hi, ich bin <span>Samir</span> 👋
                            </h1>
                            <h2>Frontend & Backend Developer</h2>
                            <p>
                                Ich entwickle moderne Webanwendungen mit Fokus auf Performance,
                                Skalierbarkeit und sauberen Code.
                            </p>

                            <div className="hero-buttons">
                                <Link to="/projects" className="btn primary">Projekte</Link>
                                <Link to="/contact" className="btn secondary">Kontakt</Link>
                            </div>
                        </div>

                        {/* IMAGE + 3D TECH */}
                        <div className="hero-image">
                            <div className="tech-3d-wrapper">

                                <img src="/mys.png" alt="Samir" className="main-image" />

                                <div className="tech-ring">
                                    <div className="tech-item"><img src="/react.png" alt="" /><p>React</p></div>
                                    <div className="tech-item"><img src="/java.png" alt="" /><p>Java</p></div>
                                    <div className="tech-item"><img src="/angular.png" alt="" /><p>Angular</p></div>
                                    <div className="tech-item"><img src="/git.png" alt="" /><p>Git</p></div>
                                    <div className="tech-item"><img src="/postgres.png" alt="" /><p>Postgres</p></div>
                                    <div className="tech-item"><img src="/springboot.png" alt="" /><p>Spring Boot</p></div>
                                    <div className="tech-item"><img src="/html5.png" alt="" /><p>HTML</p></div>
                                    <div className="tech-item"><img src="/mongodb.png" alt="" /><p>MongoDB</p></div>
                                    <div className="tech-item"><img src="/CSS3.png" alt="" /><p>CSS</p></div>
                                </div>

                            </div>
                        </div>

                    </div>
                </section>
            </div>
        </>
    );
}

export default Home;