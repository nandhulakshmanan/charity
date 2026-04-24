import React from 'react'
import './Home.css';
import Button1 from '../../Components/Commonbutton/Button1';
export default function Homehero() {
  return (
    <section className='herosec'>
        <div className="herocontent">
            <h1>Let's Save More Lifes With Our Helping Hand</h1>
            <p>Aliqu diam amet diam et eos. Clita erat ipsum et lorem sed stet lorem sit clita duo justo erat amet</p>
            <Button1 Mybtn1={"Learn More"} />
        </div>
    </section>
  )
}
