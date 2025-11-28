// ProjectGallery.jsx
import React, { useState } from "react";

const projects = [
  {
    id: 1,
    title: "Weather App",
    src: "https://via.placeholder.com/400x250?text=Weather+App",
  },
  {
    id: 2,
    title: "E‑Commerce Site",
    src: "https://via.placeholder.com/400x250?text=E‑Commerce",
  },
  {
    id: 3,
    title: "Chat Application",
    src: "https://via.placeholder.com/400x250?text=Chat+App",
  },
  {
    id: 4,
    title: "Portfolio Website",
    src: "https://via.placeholder.com/400x250?text=Portfolio",
  },
  {
    id: 5,
    title: "Task Manager",
    src: "https://via.placeholder.com/400x250?text=Task+Manager",
  },
  {
    id: 6,
    title: "Blog Platform",
    src: "https://via.placeholder.com/400x250?text=Blog+Platform",
  },
];

function ProjectGallery() {
  const [selected, setSelected] = useState(null);

  const openModal = (project) => setSelected(project);
  const closeModal = () => setSelected(null);

  return (
    <>
      <div className="gallery-grid">
        {projects.map((project) => (
          <div
            key={project.id}
            className="gallery-item"
            onClick={() => openModal(project)}
          >
            <img src={project.src} alt={project.title} />
            <div className="gallery-title">{project.title}</div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>
              ×
            </button>
            <img
              src={selected.src}
              alt={selected.title}
              className="modal-image"
            />
            <h2>{selected.title}</h2>
          </div>
        </div>
      )}
    </>
  );
}

export default ProjectGallery;