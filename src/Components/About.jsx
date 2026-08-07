import React from "react";
import "./About.css";
import Navbar from "./Navbar";
import BackButton from "./BackButton";
import Photo from "../Img/Photo.jpeg";

function About() {
  return (
    <div className="page-enter">
      <Navbar />
      <BackButton />

      <section className="about-section">
        <div className="about-container">
          {/* Header & Profile Photo */}
          <div className="about-header animate-fade-up">
            <div className="image-container">
              <img src={Photo} alt="Aman V. Yadav" className="profile-photo" />
            </div>
            <div className="header-text">
              <h1>
                Hello, I'm <span>Aman .V. Yadav</span>
              </h1>
              <h2 className="role">Full-Stack Web Developer</h2>
            </div>
          </div>

          {/* Content Cards Grid */}
          <div className="about-content">
            <div className="content-card animate-fade-up delay-1">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c0-4 3.6-6 8-6s8 2 8 6" />
                </svg>
              </div>
              <h3>Who I Am</h3>
              <p>
                Hello My Self <strong>Aman Vijaykumar Yadav</strong> I am A full
                stack Developer Specilized in Java And Basic Python Living in
                Mumbai Maharashtra in Thane District For More than 18 Years, And
                My goal is to continuously improve my programming skills, learn
                new technologies, and build applications that solve real-world
                problems.
              </p>
            </div>

            <div className="content-card animate-fade-up delay-2">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l9 4.5-9 4.5-9-4.5L12 2z" />
                  <path d="M3 6.5v6.5c0 2.5 4 4.5 9 4.5s9-2 9-4.5V6.5" />
                </svg>
              </div>
              <h3>Skills &amp; Certifications</h3>
              <p>
                I am specialize in{" "}
                <strong>
                  HTML, CSS, JavaScript, React, Boostrap, Mysql and Core Java
                </strong>
                . I recently completed my full-stack web development training on
                June 30th, 2026, from{" "}
                <a
                  href="https://www.yuhaspro.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="highlight-link"
                >
                  YuHasPro Computer Institute
                </a>
                , earning ISO and IBM certifications.
              </p>
            </div>

            <div className="content-card animate-fade-up delay-3">
              <div className="card-icon">
                <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z" />
                  <path d="M6 12v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5" />
                </svg>
              </div>
              <h3>Education &amp; Projects</h3>
              <p>
                I completed my SSC and HSC (Science stream) from{" "}
                <a
                  href="https://stlawrencethane.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="highlight-link"
                >
                  St. Lawrence High School
                </a>{" "}
                with A Grades. Currently, I am expanding my portfolio by working
                on various freelance projects, which you can find on my{" "}
                <a
                  href="https://github.com/Aman-yadav2967"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="highlight-link"
                >
                  GitHub Profile
                </a>
                . My next major goal is to pursue a B.Tech degree to further
                advance my technical expertise.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
