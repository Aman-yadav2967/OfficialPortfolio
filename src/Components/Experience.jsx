import React from "react";
import "./Skills.css";
import Navbar from "./Navbar";
import BackButton from "./BackButton";

import HTML from "../Img/Html.jpg";
import Bootstrap from "../Img/images.jpg";
import Java from "../Img/Java.png";
import ReactImg from "../Img/React.png";
import JavaScript from "../Img/Javasc.png";
import MySQL from "../Img/Mysql.png";

const skills = [
  {
    name: "HTML",
    image: HTML,
    link: "https://www.geeksforgeeks.org/html/html-introduction/",
  },
  {
    name: "JavaScript",
    image: JavaScript,
    link: "https://www.geeksforgeeks.org/javascript/introduction-to-javascript/",
  },
  {
    name: "Bootstrap",
    image: Bootstrap,
    link: "https://getbootstrap.com/docs/4.1/getting-started/introduction/",
  },
  {
    name: "Java",
    image: Java,
    link: "https://www.oracle.com/java/technologies/introduction-to-java.html",
  },
  {
    name: "React",
    image: ReactImg,
    link: "https://react.dev/learn",
  },
  {
    name: "MySQL",
    image: MySQL,
    link: "https://www.oracle.com/in/mysql/what-is-mysql/",
  },
];

function Experience() {
  return (
    <div className="page-enter">
      <Navbar />
      <BackButton />

      <section className="skills-section">
        <h1 className="title animate-fade-up">My Skills</h1>
        <p className="subtitle animate-fade-up delay-1">
          Technologies that I use for Web Development
        </p>

        <div className="skills-container">
          {skills.map((skill, index) => (
            <div
              className="skill-card animate-fade-up"
              style={{ animationDelay: `${0.1 * (index + 1)}s` }}
              key={index}
            >
              <div className="skill-image-wrapper">
                <img src={skill.image} alt={skill.name} className="skill-image" />
              </div>

              <h2>{skill.name}</h2>

              <div className="buttons">
                <a href={skill.link} target="_blank" rel="noopener noreferrer">
                  <button className="learn-btn">
                    <svg
                      viewBox="0 0 24 24"
                      width="16"
                      height="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4z" />
                    </svg>
                    Learn More
                  </button>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Experience;
