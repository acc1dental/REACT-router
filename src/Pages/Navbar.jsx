import React from 'react'
import './Navbar.scss'
import { Link } from "react-router-dom"


const Navbar = () => {
  return (
    <nav>
          <div className="nav_logo">
            <img src="./public/logo.png" alt="" />
          </div>
          <ul>
            <li><Link to={"/"}>Home</Link></li>
            <li><Link to={"/about"}>About</Link></li>
            <li><Link to={"/service"}>Services</Link></li>
            
          </ul>
          <div className="btn">
             <ul>
              <li><a href="">Let's Talk</a></li>
             </ul>
          </div>
        </nav>
  )
}

export default Navbar