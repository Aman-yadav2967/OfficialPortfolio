import React, { useState, useRef } from "react";
import "./Contact.css";
import emailjs from "@emailjs/browser";
import Navbar from "./Navbar";
import BackButton from "./BackButton";

// EmailJS credentials are read from environment variables so they can be
// changed in Vercel (Project Settings -> Environment Variables) without
// touching the code. The values already used during development are kept
// as a fallback so the form keeps working even if the env vars aren't set.
const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_t27td1g";
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_mac8jwq";
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "eWeoBOiVCu9X1miT0";

function Contact() {
  const form = useRef();
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // "success" | "error" | null

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);
    setStatus(null);

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, form.current, {
        publicKey: PUBLIC_KEY,
      })
      .then(
        () => {
          setStatus("success");
          setFormData({ name: "", email: "", message: "" }); // reset React state
          e.target.reset(); // reset the actual form fields
          setSending(false);
        },
        (error) => {
          console.error("Failed to send email:", error?.text || error);
          setStatus("error");
          setSending(false);
        },
      );
  };

  return (
    <div className="page-enter contact-page">
      <Navbar />
      <BackButton />

      <section className="contact-section">
        <div className="contact-card">
          <h1>Contact Me</h1>

          <p>
            Have a project or want to work together? Feel free to send me a
            message.
          </p>

          <form ref={form} onSubmit={sendEmail} className="contact-form">
            {/* Hidden field so replies from your inbox go straight back
                to the visitor's email address (map this to {{reply_to}}
                in your EmailJS template). */}
            <input type="hidden" name="reply_to" value={formData.email} />

            <div className="input-box">
              <svg className="input-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
              </svg>
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-box">
              <svg className="input-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="M3 7l9 6 9-6" />
              </svg>
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="input-box">
              <svg className="input-icon textarea-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
              <textarea
                rows="6"
                name="message"
                placeholder="Write your message..."
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <button type="submit" className="send-btn" disabled={sending}>
              {sending ? (
                "Sending..."
              ) : (
                <>
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 2 11 13" />
                    <path d="M22 2 15 22l-4-9-9-4z" />
                  </svg>
                  Send Message
                </>
              )}
            </button>

            {status === "success" && (
              <p className="form-status form-status-success">
                ✅ Message sent successfully! I'll get back to you soon.
              </p>
            )}
            {status === "error" && (
              <p className="form-status form-status-error">
                ❌ Something went wrong. Please try again or email me
                directly.
              </p>
            )}
          </form>
        </div>
      </section>
    </div>
  );
}

export default Contact;
