import React from "react";
import "./Tech.css";
import NavBar from "../../components/NavBar/NavBar.jsx";

function Tech() {
    return (
        <>
            <NavBar />

            <div className="tech-page">

                {/* HEADER */}
                <section className="tech-header">
                    <h1>Mein Tech Stack</h1>
                    <p>Technologien und Tools, mit denen ich arbeite</p>
                </section>

                {/* GRID */}
                <section className="tech-grid">

                    {/* FRONTEND */}
                    <div className="tech-category">
                        <h2>Frontend</h2>

                        <div className="tech-items">
                            <div className="tech-card">
                                <img src="/react.png" alt="React" />
                                <p>React</p>
                            </div>

                            <div className="tech-card">
                                <img src="/angularjs.jpg" alt="Angular" />
                                <p>Angular</p>
                            </div>

                            <div className="tech-card">
                                <img src="/html5.png" alt="HTML" />
                                <p>HTML5</p>
                            </div>

                            <div className="tech-card">
                                <img src="/CSS3.png" alt="CSS" />
                                <p>CSS3</p>
                            </div>
                        </div>
                    </div>

                    {/* BACKEND */}
                    <div className="tech-category">
                        <h2>Backend</h2>

                        <div className="tech-items">
                            <div className="tech-card">
                                <img src="/java.png" alt="Java" />
                                <p>Java</p>
                            </div>

                            <div className="tech-card">
                                <img src="/springboot.png" alt="Spring Boot" />
                                <p>Spring Boot</p>
                            </div>

                            <div className="tech-card">
                                <img src="/mongodb.png" alt="MongoDB" />
                                <p>MongoDB</p>
                            </div>

                            <div className="tech-card">
                                <img src="/postgres.png" alt="Postgres" />
                                <p>PostgreSQL</p>
                            </div>
                        </div>
                    </div>

                    {/* TOOLS */}
                    <div className="tech-category">
                        <h2>Tools</h2>

                        <div className="tech-items">
                            <div className="tech-card">
                                <img src="/git.png" alt="Git" />
                                <p>Git</p>
                            </div>
                        </div>
                    </div>

                </section>

            </div>
        </>
    );
}

export default Tech;