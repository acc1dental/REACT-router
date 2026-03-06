import React from 'react'
import './Footer.scss'
const Footer = () => {
  return (
    <footer>

        <div className="end">

          <div className="one">
          <img src="public/logo1.png" alt="" />
          <p>Lorem ipsum dolor sit amet,<br /> consectetur adipiscing elit. Tortor <br />facilisi quis risus egestas ipsum.</p>
        </div>

        <div className="two">
          <h1>Location</h1>
          <p>3517 W. Gray St. Utica,<br /> Pennsylvania 57867</p>
        </div>

        <div className="three">
          <h1>Call Us</h1>
          <p>(252) 555-0126 <br /> <br />
          info@youremai.com</p>
        </div>


        


        </div>  

        <div className="the_end">
          <p>Copyright 2021. All Right Reserved By Ojjomedia</p>
          <p>Privacy Plicy</p>
          <p>Therms of Us</p>
        </div>

        
        
      </footer>
  )
}

export default Footer