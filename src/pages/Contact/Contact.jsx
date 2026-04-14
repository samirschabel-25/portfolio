import React, { useRef } from "react";
import "./Contact.css";
import NavBar from "../../components/NavBar/NavBar.jsx";
import emailjs from "@emailjs/browser";

function Contact() {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();

        const serviceID = "service_vm8bhqd";
        const templateID = "template_f5tdn2x";
        const autoReplyID = "template_6kgwpoc";
        const publicKey = "p_XbmiL_2pHL6S48t"; // 🔥 HIER ERSETZEN

        // 1️⃣ Mail an dich
        emailjs.sendForm(serviceID, templateID, form.current, publicKey)
            .then(() => {
                console.log("Mail an dich gesendet ✅");

                // 2️⃣ Auto Reply
                return emailjs.send(
                    serviceID,
                    autoReplyID,
                    {
                        user_name: form.current.user_name.value,
                        user_email: form.current.user_email.value,
                        message: form.current.message.value,
                    },
                    publicKey
                );
            })
            .then(() => {
                alert("Nachricht erfolgreich gesendet 🚀");
                e.target.reset();
            })
            .catch((error) => {
                console.log("❌ Fehler:", error);
                alert("Fehler beim Senden ❌");
            });
    };

    return (
        <>
            <NavBar />

            <div className="contact">
                <section className="contact-container">

                    {/* HEADER */}
                    <div className="contact-header">
                        <h1>Kontakt</h1>
                        <p>Habe ich dein Interesse geweckt? Dann schreibe mir doch eine Nachricht 🚀</p>
                    </div>

                    {/* FORM */}
                    <form ref={form} onSubmit={sendEmail} className="contact-form">

                        <input
                            type="text"
                            name="user_name"
                            placeholder="Dein Name"
                            required
                        />

                        <input
                            type="email"
                            name="user_email"
                            placeholder="Deine Email"
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="Deine Nachricht"
                            rows="5"
                            required
                        ></textarea>

                        <button type="submit" className="btn primary">
                            Nachricht senden
                        </button>

                    </form>

                </section>
            </div>
        </>
    );
}

export default Contact;