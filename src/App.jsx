import React, { useState } from "react";
import "./App.css";
import Header from './Header';
import Footer from './Footer';
function App() {
  return (
    <>
      <Header />
      <main className="main-content">
        <section id="about">
          <h1>About Me</h1>
          <p>
            Hi, I'm Madhu — an MCA student and aspiring Java developer passionate
            about full-stack development and building creative projects.
          </p>
        </section>

        <section id="projects">
          <h1>Projects</h1>
          <p>Here you can showcase your latest web or mobile app projects.</p>
        </section>

        <section id="contact">
          <h1>Contact</h1>
          <p>Email: madhuchannappa@gmail.com</p>
        </section>
      </main>
  <Footer />
    </>
  );
}

export default App;