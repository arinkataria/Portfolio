import React from "react";

import logo from "../assets/letter-a-logo-7c65ceec-ca7f-46d9-a375-c56629d04a0e.jpg"; // adjust path
import './Navbar.css'

const Navbar = () => {
  return (
    <nav>
      <div className="nav-left">
        <img src={logo} alt="Logo" />
      </div>
      <div className="nav-right">
        <a className='nr' href="#home">Home</a>
        <a className='nr' href="#about">About</a>
        <a className='nr' href="#skills">Skills</a>
        <a className='nr' href="#projects">Projects</a>
        <a className='nr' href="#contacts">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
