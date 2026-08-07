import React from "react";
import Navbar from "./Navbar";
import "./Home.css";
import "./Hero.css";
import Hero from "../Img/Photo.jpeg";

function Home() {
  return (
    <div className="page-enter">
      <Navbar />

      {/* Hero's Page  */}
      <header className="hero">
        <div className="hero-container">
          {/* Left Column: Text & Call to Actions */}
          <div className="hero-content">
            <span className="hero-greeting animate-fade-up">Hello, I&apos;m</span>

            <h1 className="hero-title animate-fade-up delay-1">
              Aman <span className="highlight">VijayKumar Yadav</span>
            </h1>

            <h2 className="hero-role animate-fade-up delay-2">
              Java Full Stack Developer
            </h2>

            <p className="hero-description animate-fade-up delay-3">
              I specialize in building scalable, secure, and responsive web
              applications. With expertise in{" "}
              <strong className="tech-tag">Java</strong>,{" "}
              <strong className="tech-tag">Spring Boot</strong>,{" "}
              <strong className="tech-tag">React</strong>, and{" "}
              <strong className="tech-tag">MySQL</strong>, I turn complex
              requirements into seamless digital experiences.
            </p>

            <div className="hero-actions animate-fade-up delay-4">
              <a href="/projects" className="btn btn-primary">
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16v12H4z" />
                  <path d="M8 20h8M12 16v4" />
                </svg>
                View My Projects
              </a>
              <a href="/testimonials" className="btn btn-secondary">
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
                Contact Me
              </a>
            </div>
            {/* Social Media */}
            <div className="social-section animate-fade-up delay-5">
              <h4>Follow Me</h4>

              <div className="social-links">
                <a
                  href="https://www.linkedin.com/in/aman-yadav-b5b982319/"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56z" />
                  </svg>
                  LinkedIn
                </a>

                <a
                  href="https://github.com/Aman-yadav2967"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <svg viewBox="0 0 16 16" width="18" height="18" fill="currentColor">
                    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
                  </svg>
                  GitHub
                </a>

                <a
                  href="https://www.instagram.com/aman._.yadav._._?igsh=dG84bGZybHZxY3Zp"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                  </svg>
                  Instagram
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Image / Avatar */}
          <div className="hero-visual">
            <div className="image-wrapper">
              <div className="image-glow"></div>
              <img
                src={Hero}
                alt="Aman VijayKumar Yadav - Java Full Stack Developer"
                className="profile-img"
              />
            </div>
          </div>
        </div>
      </header>
    </div>
  );
}

export default Home;
