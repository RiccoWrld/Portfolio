import React from "react";
import "./ProjectsCard.css";

const ProjectsCard = ({ projIMG, projTitle, projDesc, proj_link }) => {
  return (
    <div className="project-card">
      <img
        src={projIMG}
        alt={projTitle}
        width={350}
        height={200}
        className="project-image"
      />
      <h3 className="project-title">{projTitle}</h3>
      <p className="project-description">{projDesc}</p>
      <a
        href={proj_link}
        target="_blank"
        rel="noopener noreferrer"
        className="project-btn"
      >
        View Project
      </a>
    </div>
  );
};

export default ProjectsCard;
