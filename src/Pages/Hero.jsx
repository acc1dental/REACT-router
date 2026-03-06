import React from 'react'
import './Hero.scss'

const Hero = () => {
  return (
     <div className="hero">
          <div className="left">
            <h1>Choose What Matters <br />To Your Business & Your <br />Customers.</h1>
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam
              <br />in digni ssim euismod purus donec mus vulputate habitant iaculis. Com
              <br />odo enim ornare turpis tempus enim, nibh nulla. Rhoncus sed.</p>
            <ul>
              <li><a href="">Get Start Now</a></li>
            </ul>
          </div>

          <div className="right">
            <img src="./public/hero.png" alt="" />
          </div>
        </div>
  )
}

export default Hero