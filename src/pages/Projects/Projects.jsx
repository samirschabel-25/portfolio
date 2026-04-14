import React from "react";
import "./Projects.css";
import NavBar from "../../components/NavBar/NavBar.jsx";

function Projects() {
    return (
        <>
            <NavBar />

            <div className="projects-page">

                {/* HEADER */}
                <section className="projects-header">
                    <h1>Meine Projekte</h1>
                    <p>Einige meiner Arbeiten als Frontend & Backend Developer</p>
                </section>

                {/* PROJECT GRID */}
                <section className="projects-grid">

                    {/* PROJECT 1 - HAWIFY */}
                    <div className="project-card">
                        <img src="/hawify.png" alt="HAWIFY" />

                        <div className="project-content">
                            <h3>Hawify</h3>
                            <p>
                                Hawify ist eine moderne Webanwendung mit Fokus auf Performance,
                                Skalierbarkeit und Benutzerfreundlichkeit. HAWI.FY ist eine Kombination
                                aus den Worten "Hauswirtschaft" und dem englischen Wort "Identify"
                                (deu.: "identifizieren"). Die Anwendung wurde im Rahmen des Web-Development Bootcamps
                                von "neuefische" programmiert. Die Programmierung dieser Anwendung betrug insgesamt
                                vier Wochen und dient als nützliche Hilfestellung für den Haushaltsalltag.
                                Die primären Komponenten bestehen aus einem Kassenbuch und einer Einkaufsliste.
                                Als weitere nützliche Features wurden noch ein Taschenrechner mit einfacher Funktion
                                und ein Kalender für die täglichen "To-Do's" einprogramiert. Erweiterungen der Anwendung
                                sind geplant.
                            </p>

                            <div className="tech-tags">
                                <span>React</span>
                                <span>JavaScript</span>
                                <span>Vercel</span>
                                <span>Responsive Design</span>
                                <span>Bootstrap</span>
                            </div>

                            <div className="project-links">
                                <a href="https://hawify.vercel.app/" target="_blank" rel="noreferrer">
                                    Live Demo
                                </a>
                                <a href="https://github.com/samirschabel-25/hawify" target="_blank" rel="noreferrer">
                                    GitHub
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* PROJECT 2 */}
                    <div className="project-card">
                        <img src="/flohmarkt_app.png" alt="Portfolio Website" />

                        <div className="project-content">
                            <h3>Flohmarkt Management Tool</h3>
                            <p>
                                Der Flohmarkt Management Tool ist eine webbasierte Anwendung zur
                                einfachen Organisation und Verwaltung von Flohmarkt-Verkäufen.
                                Das Tool ermöglicht es, Artikel übersichtlich zu erfassen, Verkäufern
                                zuzuordnen und den Überblick über angebotene sowie verkaufte Produkte
                                zu behalten.

                                Im Fokus steht eine unkomplizte, direkte Nutzung ohne Benutzerkonten,
                                wodurch sich das Tool besonders für kleinere Flohmärkte oder
                                private Verkäufe eignet. Ziel ist es, typische Abläufe wie
                                Inventarverwaltung und Verkaufsübersicht digital und effizient
                                abzubilden. Das Speichern der Daten läuft auf dem lokalen Browser, die jederzeit
                                abgerufen werden können.
                            </p>

                            <div className="tech-tags">
                                <span>React</span>
                                <span>CSS</span>
                                <span>Bootstrap</span>
                                <span>JavaScript</span>
                                <span>Vercel</span>
                            </div>

                            <div className="project-links">
                                <a href="https://flea-market-manager.vercel.app/" target="_blank" rel="noreferrer">Live Demo</a>
                                <a href="https://github.com/samirschabel-25/flea-market-manager" target="_blank" rel="noreferrer">GitHub</a>
                            </div>
                        </div>
                    </div>

                    {/* PROJECT 3 */}
                    <div className="project-card">
                        <img src="/yugioh.png" alt="Backend API" />

                        <div className="project-content">
                            <h3>Yu-Gi-Oh! Card Creator</h3>
                            <p>
                                Die Web-App Yu-Gi-Oh Card Creator ist ein browserbasiertes Tool,
                                mit dem Nutzer eigene, individuell gestaltete Yu-Gi-Oh-Karten erstellen
                                können. Dabei lassen sich typische Kartenelemente wie Name, Attribute,
                                Effekte, Werte und Bilder frei anpassen, sodass realistisch aussehende
                                Karten im Stil des Originals entstehen.

                                Die Anwendung richtet sich vor allem an Fans des Spiels und bietet
                                eine einfache, kreative Möglichkeit, eigene Kartenideen umzusetzen –
                                etwa für private Sammlungen, Fan-Projekte oder zum Teilen mit anderen.
                                Solche Tools sind generell darauf ausgelegt, Karten möglichst
                                originalgetreu darzustellen und gleichzeitig umfangreiche
                                Anpassungsmöglichkeiten zu bieten. Zudem besitzt die App auch eine umfangreiche
                                Kartendatenbank, bei dem man jede bisher veröffentlichte Karte aus dem Spiel
                                direkt einsehen kann.
                            </p>

                            <div className="tech-tags">
                                <span>React</span>
                                <span>Typescript</span>
                                <span>Java</span>
                                <span>Spring Boot</span>
                            </div>

                            <div className="project-links">
                                <a href="https://yugiohcardcreator.vercel.app/" target="_blank" rel="noreferrer">Live Demo</a>
                                <a href="https://github.com/samirschabel-25/yugiohcardcreator" target="_blank" rel="noreferrer">GitHub</a>
                            </div>
                        </div>
                    </div>

                </section>

            </div>
        </>
    );
}

export default Projects;