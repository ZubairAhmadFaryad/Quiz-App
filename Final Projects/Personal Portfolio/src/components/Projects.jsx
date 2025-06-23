import React from "react";

const Projects = () => {
  const projects = [
    {
      name: "Weather App",
      description: "Shows current weather using OpenWeatherMap API.",
      link: "https://yourweatherapp.netlify.app",
    },
    {
      name: "To-Do App",
      description: "Add, delete, search tasks using React.",
      link: "https://yourtodoapp.netlify.app",
    },
    {
      name: "personel portfolio",
      description: "Add, delete, search tasks using React.",
      link: "http://localhost:5173/",
    },
  ];

  return (
    <section className="container py-5">
      <h2 className="text-center mb-4">Projects</h2>
      <div className="row">
        {projects.map((project, index) => (
          <div className="col-md-6 mb-3" key={index}>
            <div className="card shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title">{project.name}</h5>
                <p className="card-text">{project.description}</p>
                <a
                  href={project.link}
                  className="btn btn-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Project
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
