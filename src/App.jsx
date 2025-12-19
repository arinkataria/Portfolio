import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import Navbar from './Components/Navbar'



function App() {

  return (
    <>
      <Navbar/>

    <section className="home" id="home">

       <img src="/src/assets/IMG-20250312-WA0001.jpg" alt="" />
       <div className="home-content">
        <h1>Arin Kataria</h1>
        <p>Front end Developer (Fresher)</p>
       </div>
    </section>
    <section className="about" id="about">
      <center><u>About Me</u></center>
      <center>I am a passionate frontend developer with strong skills in HTML, CSS, and JavaScript. I enjoy building responsive, user-friendly websites and exploring modern frameworks like React. Eager to learn and grow, I focus on writing clean code and creating engaging digital experiences that solve real user problems.</center>

    </section>
    <section className="skills" id="skills">
    <center><u>SKILLS</u></center>
     <center> <p>--HTML</p>
      <p>--CSS</p>
      <p>--JS</p>
      <p>--REACT</p>
      <p>--MONGO-DB</p> </center>
    </section>
    <section className="projects" id="projects">
      <center><u>Projects</u></center>
      <p>--Created a coffee website ,applying html ,css,and js.</p>
      <p>--Created a clone website of Airbnb.</p>
      <p>--Develop a google sign in form</p>
      <p>--Created a clone of spotify using html and css .</p>
    </section>
    <section className="contacts" id="contacts">
    <center><u>Contacts</u></center>
        <a href="https://github.com/arinkataria">Github</a>
        <p>G-mail : arinkataria830@gmail.com</p>
        <a href="https://www.linkedin.com/in/arin-kataria-a39a70283/">linked-in</a>
        <p>Ph No.- +91-7427866169</p>

    </section>
    </>
  )
}

export default App
