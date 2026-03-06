import React from 'react'
import './About.scss'

const About = () => {
  return (
    <div className="grow">

        <div className="left">
          <p className="us">About Us</p>

          <h1>Grow Your Business With <br />Our Agency</h1>
          
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Convallis <br />arcu in tincidunt sed imperdiet etiam fames. Tincidunt augue risus <br />mattis eget sem habitant id ultrices augue. Sit rhoncus .</p>

          <div className="three">
            <p>Innovative website design</p>
            <p>UI/UX design with global trends</p>
            <p>Web and email hosting service</p>
          </div>
        </div>

        <div className="right">
          <img src="./public/grow.png" alt="" />
        </div>

      </div>
  )
}

export default About