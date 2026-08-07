import React from "react";
import "./Projects.css";
import Navbar from "./Navbar";
import BackButton from "./BackButton";
import Card from "../Img/Card.png";
import Port from "../Img/Port.png";
import Ecom from "../Img/Ecom.png";

const myProjects = [
  {
    id: 1,
    title: "Fake Store API Cards",
    description:
      "A MERN stack application that utilizes the OpenAI DALL-E API to generate unique images from text prompts.",
    tech: ["Reactjs", "HTML", "CSS", "JavaScript"],
    image: Card,
    github: "https://card-data-phi.vercel.app",
  },
  {
    id: 2,
    title: "Demo Portfolio",
    description:
      "Real-time cryptocurrency visualization platform using Coingecko API and Chart.js.",
    tech: ["React", "Chart.js", "Tailwind", "API"],
    image: Port,
    github: "http://my-portfolio-iota-two-43.vercel.app",
  },
  {
    id: 3,
    title: "E-commerce Demo",
    description:
      "A responsive e-commerce website built with React and integrated with a RESTful API.",
    tech: ["React", "Node.js", "Express", "MongoDB"],
    image: Ecom,
    github: "https://e-commerce-demo-eight-iota.vercel.app",
  },
];

const ProjectCard = ({ project }) => {
  return (
    <div className="project-card">
      {/* This container handles the hover effects */}
      <div className="image-container">
        <img
          src={project.image}
          alt={project.title}
          className="project-image"
        />

        {/* The overlay that appears on hover */}
        <div className="image-overlay">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            title="View Live / Repo"
          >
            <svg
              className="overlay-icon"
              viewBox="0 0 16 16"
              width="48"
              height="48"
              fill="currentColor"
            >
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
          </a>
        </div>
      </div>

      <div className="project-details">
        <h3 className="project-title">{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tech-list">
          {project.tech.map((tag, index) => (
            <li key={index} className="tech-tag">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <div className="page-enter">
      <Navbar />
      <BackButton />

      <section className="projects-section" id="projects">
        <h2 className="section-title">My Creations</h2>
        <div className="projects-grid">
          {myProjects.map((proj) => (
            <ProjectCard key={proj.id} project={proj} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Projects;
