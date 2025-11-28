import { useState } from "react";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [modalImg, setModalImg] = useState("");
  const [modalCaption, setModalCaption] = useState("");

  const projects = [
    { src: "/images/weather.jpg", title: "Weather App" },
    { src: "/images/ecommerce.jpg", title: "E-Commerce Site" },
    { src: "/images/chat.jpg", title: "Chat Application" },
    { src: "/images/portfolio.jpg", title: "Portfolio Website" },
    { src: "/images/task.jpg", title: "Task Manager" },
    { src: "/images/blog.jpg", title: "Blog Platform" }
  ];

  const openModal = (src, title) => {
    setModalImg(src);
    setModalCaption(title);
    setIsOpen(true);
  };

  return (
    <div className="app">
      <h1 className="title">Student Project Gallery</h1>

      <div className="gallery">
        {projects.map((p, i) => (
          <div key={i} className="card" onClick={() => openModal(p.src, p.title)}>
            <img src={p.src} alt={p.title} />
            <p>{p.title}</p>
          </div>
        ))}
      </div>

      {isOpen && (
        <div className="modal" onClick={() => setIsOpen(false)}>
          <span className="close">&times;</span>
          <img className="modal-img" src={modalImg} alt={modalCaption} />
          <p className="modal-caption">{modalCaption}</p>
        </div>
      )}
    </div>
  );
}

export default App;
