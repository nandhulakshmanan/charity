import React from 'react'
import './Home.css';
import Abtimg1 from '../../Assets/banner2.jpg';
import Abtimg2 from '../../Assets/banner3.jpg';
import Button1 from '../../Components/Commonbutton/Button1';
import Button2 from '../../Components/Commonbutton/Button2';
export default function Homeaboutpart() {
  return (
    <section className='homeabout'>
      <div className="homeabtleft">
          <img src={Abtimg1} alt='abt img 1' />
          <img src={Abtimg2} alt='abt img 1' />
      </div>
      <div className="homeabtright">
        <h2>About Us</h2>
        <h1>We Help People In Need Around The World</h1>
        <div className="borderorg">
          <p>Aliqu diam amet diam et eos. Clita erat ipsum et lorem sed stet lorem sit clita duo justo erat amet</p>
        <p>Jhon Doe, Founder</p>
        </div>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. At expedita saepe sed asperiores eveniet doloribus animi amet similique odit aspernatur tenetur laborum mollitia a voluptatibus ducimus, perferendis dolore. Eveniet, ut?</p>

        <div>
            <Button1 Mybtn1={"Learn More"} />
            <Button2 Mybtn2={"View More"} />
        </div>
      </div>
    </section>
  )
}
