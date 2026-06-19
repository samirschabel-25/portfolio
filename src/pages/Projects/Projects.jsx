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
          <section className="projects-header">
            <h1>Projekte & Case Studies</h1>
            <p>
              Eine Auswahl meiner Arbeiten aus den Bereichen Frontend, Backend,
              Machine Learning und künstliche Intelligenz. Alle Projekte
              enthalten eine Live-Demo sowie den vollständigen Quellcode auf
              GitHub.
            </p>
          </section>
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
                Skalierbarkeit und Benutzerfreundlichkeit. HAWI.FY ist eine
                Kombination aus den Worten "Hauswirtschaft" und dem englischen
                Wort "Identify" (deu.: "identifizieren"). Die Anwendung wurde im
                Rahmen des Web-Development Bootcamps von "neuefische"
                programmiert. Die Programmierung dieser Anwendung betrug
                insgesamt vier Wochen und dient als nützliche Hilfestellung für
                den Haushaltsalltag. Die primären Komponenten bestehen aus einem
                Kassenbuch und einer Einkaufsliste. Als weitere nützliche
                Features wurden noch ein Taschenrechner mit einfacher Funktion
                und ein Kalender für die täglichen "To-Do's" einprogramiert.
                Erweiterungen der Anwendung sind geplant.
              </p>

              <div className="tech-tags">
                <span>React</span>
                <span>JavaScript</span>
                <span>Vercel</span>
                <span>Responsive Design</span>
                <span>Bootstrap</span>
              </div>

              <div className="project-links">
                <a
                  href="https://hawify.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
                <a
                  href="https://github.com/samirschabel-25/hawify"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>

          {/* PROJECT 2 */}
          <div className="project-card">
            <img src="/flohmarkt_app.png" alt="Flohmarkt Management Tool" />

            <div className="project-content">
              <h3>Flohmarkt Management Tool</h3>
              <p>
                Der Flohmarkt Management Tool ist eine webbasierte Anwendung zur
                einfachen Organisation und Verwaltung von Flohmarkt-Verkäufen.
                Das Tool ermöglicht es, Artikel übersichtlich zu erfassen,
                Verkäufern zuzuordnen und den Überblick über angebotene sowie
                verkaufte Produkte zu behalten. Im Fokus steht eine unkomplizte,
                direkte Nutzung ohne Benutzerkonten, wodurch sich das Tool
                besonders für kleinere Flohmärkte oder private Verkäufe eignet.
                Ziel ist es, typische Abläufe wie Inventarverwaltung und
                Verkaufsübersicht digital und effizient abzubilden. Das
                Speichern der Daten läuft auf dem lokalen Browser, die jederzeit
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
                <a
                  href="https://flea-market-manager.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>
                <a
                  href="https://github.com/samirschabel-25/flea-market-manager"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
          {/* PROJECT 1 - EMOTION DETECTOR AI */}

          <div className="project-card">
            <img src="/emotion_detector.png" alt="Emotion Detector AI" />
            <div className="project-content">
              <h3>Emotion Detector AI</h3>

              <p>
                Full-Stack Machine-Learning-Anwendung zur Erkennung von
                Emotionen in deutschsprachigen Texten. Das Projekt kombiniert
                ein trainiertes Scikit-Learn-Modell mit einer
                FastAPI-REST-Schnittstelle und einem modernen React-Frontend.
                Benutzer können Texte analysieren und erhalten die vorhergesagte
                Emotion inklusive Wahrscheinlichkeiten, Diagramm-Visualisierung
                und Analyse-Historie. Das Frontend wurde auf Vercel deployed,
                das Backend auf Render bereitgestellt.
              </p>

              <div className="tech-tags">
                <span>Python</span>
                <span>Machine Learning</span>
                <span>Scikit-Learn</span>
                <span>FastAPI</span>
                <span>React</span>
                <span>NLP</span>
                <span>Vercel</span>
                <span>Render</span>
              </div>

              <div className="project-links">
                <a
                  href="https://emotion-detector-7sqn.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/samirschabel-25/emotion-detector"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}

export default Projects;
