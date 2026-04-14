import React from "react";
import "./CurriculumVitae.css";
import NavBar from "../../components/NavBar/NavBar.jsx";

function CurriculumVitae() {
    return (
        <>
            <NavBar />

            <div className="cv-page">

                {/* HEADER */}
                <section className="cv-header">
                    <h1>Samir Schabel</h1>
                    <p>Software Developer / Data Scientist</p>
                </section>

                <div className="cv-container">

                    {/* LEFT SIDE */}
                    <div className="cv-left">

                        {/* PROFILE */}
                        <div className="cv-card">
                            <h2>Profil</h2>
                            <p>
                                Software Developer mit Fokus auf Java, Webentwicklung und Data Science.
                                Erfahrung in Angular, Spring Boot sowie Cloud- und Pipeline-Technologien.
                                Strukturierte Arbeitsweise kombiniert mit hoher Teamfähigkeit und Engagement.
                            </p>
                        </div>

                        {/* SKILLS */}
                        <div className="cv-card">
                            <h2>Skills</h2>
                            <ul>
                                <li>Java & Spring Boot</li>
                                <li>Angular</li>
                                <li>JavaScript, HTML, CSS</li>
                                <li>Python & SQL</li>
                                <li>Git</li>
                                <li>Data Science & AI</li>
                                <li>Terraform & Azure</li>
                            </ul>
                        </div>

                        {/* LANGUAGES */}
                        <div className="cv-card">
                            <h2>Sprachen</h2>
                            <p>Deutsch: fließend</p>
                            <p>Englisch: Muttersprache</p>
                        </div>

                        {/* CONTACT */}
                        <div className="cv-card">
                            <h2>Kontakt</h2>
                            <p>Email: schabel.samir@gmail.com</p>
                            <p>Telefon: 017661084580</p>
                            <p>Website: https://portfolio-five-liart-25.vercel.app/</p>
                        </div>

                        {/* SOFT SKILLS */}
                        <div className="cv-card">
                            <h2>Soft Skills</h2>
                            <div className="softskills-list">
                                <span className="softskill">Kommunikationsfähigkeit</span>
                                <span className="softskill">Einfühlungsvermögen</span>
                                <span className="softskill">Engagement</span>
                                <span className="softskill">Belastbarkeit</span>
                                <span className="softskill">Problemlösungskompetenz</span>
                                <span className="softskill">Strukturierte Arbeitsweise</span>
                                <span className="softskill">Stressmanagement</span>
                                <span className="softskill">Teamfähigkeit</span>
                                <span className="softskill">Eigeninitiative</span>
                                <span className="softskill">Interkulturelle Kompetenz</span>
                            </div>
                        </div>

                        {/* EHRENAMT */}
                        <div className="cv-card">
                            <h2>Ehrenamt</h2>
                            <p>Trainer beim NTSV (Niendorf)</p>
                            <p>Referent (interreligiöser Dialog)</p>
                        </div>

                    </div>

                    {/* RIGHT SIDE */}
                    <div className="cv-right">

                        {/* EXPERIENCE */}
                        <div className="cv-card">
                            <h2>Berufserfahrung</h2>

                            <div className="cv-item">
                                <h3>Junior Java Developer</h3>
                                <span>Peek & Cloppenburg, Hamburg | Feb 2023 – Jul 2025</span>
                                <p>
                                    Beratung im E-Commerce Bereich, Entwicklung moderner Angular Anwendungen,
                                    Aufbau und Weiterentwicklung von Java- und Spring Boot Backends sowie Support.
                                </p>
                            </div>

                            <div className="cv-item">
                                <h3>Trainee Software Engineer</h3>
                                <span>Maiborn Wolff GmbH, Hamburg | Mai 2022 – Okt 2022</span>
                                <p>
                                    Entwicklung einer MS Teams Erweiterung, Aufbau von Cloud-Architekturen mit Terraform & Azure
                                    sowie Mitarbeit an Projekten für Dräger.
                                </p>
                            </div>

                            <div className="cv-item">
                                <h3>Assistenz der Projektleitung / Öffentlichkeitsarbeit</h3>
                                <span>Paritätischer Wohlfahrtsverband, Hamburg | Jan 2020 – Dez 2020</span>
                                <p>
                                    Planung und Durchführung von Veranstaltungen, Verwaltungsaufgaben sowie Erstellung einer Website.
                                </p>
                            </div>

                        </div>

                        {/* EDUCATION */}
                        <div className="cv-card">
                            <h2>Bildungsweg</h2>

                            <div className="cv-item">
                                <h3>Weiterbildung Data Science & AI (IHK)</h3>
                                <span>Sep 2025 – Jan 2026</span>
                                <p>neuefische GmbH & Spiced Academy</p>
                            </div>

                            <div className="cv-item">
                                <h3>Weiterbildung Fullstack Developer</h3>
                                <span>Sep 2021 – Apr 2022</span>
                                <p>neuefische GmbH</p>
                            </div>

                            <div className="cv-item">
                                <h3>Master of Arts – Komparative Theologie</h3>
                                <span>2015 – 2018</span>
                                <p>Universität Hamburg</p>
                            </div>

                            <div className="cv-item">
                                <h3>Bachelor of Arts – Erziehungswissenschaften</h3>
                                <span>2008 – 2015</span>
                                <p>Technische Universität Darmstadt</p>
                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </>
    );
}

export default CurriculumVitae;