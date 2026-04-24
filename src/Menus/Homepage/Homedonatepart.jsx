
import React from 'react'
import Button1 from '../../Components/Commonbutton/Button1';
export default function Homedonatepart() {
  return (
    <section className='donate'>
      <div className='donatefirst'>
        <h4> Donate Now </h4>
        <h1>Thanks For The Results Achieved With You</h1>
        <p>Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita duo justo magna dolore erat amet</p>
      </div>
      <div className="donateleft">
        <form className='ff'> 
            <input type="text" name="name" placeholder='Your Name' /> <br/>
            <input type="email" name="email" placeholder='Your Email' /> <br/>

            <div className='btns'>
                <button>$10</button>
                <button>$20</button>
                <button>$30</button>
            </div>
            

        </form>
      </div>  
    </section>
  )
}
