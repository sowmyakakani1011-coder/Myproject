import React from "react";
import "./App.css";

function App() {
  return (
    <main className="wrapper">
      <nav className="topbar">
        <h2>Sowmya Kakani</h2>
        <span className="role">React Learner</span>
      </nav>

      <section className="intro">
        <h1>Hello, I’m Sowmya Kakani</h1>
        <p>
          A B.Tech student exploring frontend development using React JS.
          I enjoy creating simple and user-friendly web pages.
        </p>
      </section>

      <section className="grid">
        <div className="card">
          <h3>About Me</h3>
          <p>
            I am a student with interest in web technologies. This portfolio is
            built using React JS to demonstrate my learning and creativity.
          </p>
        </div>

        <div className="card">
          <h3>Skills</h3>
          <ul>
            <li>HTML & CSS</li>
            <li>JavaScript Basics</li>
            <li>React JS</li>
            <li>GitHub</li>
          </ul>
        </div>

        <div className="card">
          <h3>Project</h3>
          <p>Personal Portfolio Website (React)</p>
        </div>
      </section>

      <footer className="footer">
        <p>
          GitHub:
          <a href="https://github.com/Ksowmya" target="_blank" rel="noreferrer">
            github.com/Ksowmya
          </a>
        </p>
      </footer>
    </main>
  );
}

export default App;
