import React from 'react'
import './Home.css';
import Button2 from '../../Components/Commonbutton/Button2';
import Whatwedoboxe from '../Commondesigns/Whatwedoboxe';
export default function Homewhatwedo() {
  return (
   <section className='homewhatwedo'>
        <div className="heading">
            <h3>What we Do</h3>
            <h1>Learn More What  <br />We Do And Get Involved</h1>
        </div>

        <div className="whatwedoboxs">
            <Whatwedoboxe wTitel={"Children Education"} wPara={"Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed vero dolor duo."} />
             <Whatwedoboxe wTitel={"Medical Treatment"} wPara={"Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed vero dolor duo."} />
              <Whatwedoboxe wTitel={"Children Education"} wPara={"Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed vero dolor duo."} />


{/*             
            <div className="doboxe">
                <div className="icon"><i class="bi bi-book"></i></div>
                <h2>Child Education</h2>
                <p>Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed vero dolor duo.</p>
                <Button2 Mybtn2={"Learn More"}/>
            </div>

            <div className="doboxe">
                <div className="icon"><i class="bi bi-book"></i></div>
                <h2>Child Education</h2>
                <p>Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed vero dolor duo.</p>
                <Button2 Mybtn2={"Learn More"}/>
            </div>

            <div className="doboxe">
                <div className="icon"><i class="bi bi-book"></i></div>
                <h2>Child Education</h2>
                <p>Tempor ut dolore lorem kasd vero ipsum sit eirmod sit. Ipsum diam justo sed vero dolor duo.</p>
                <Button2 Mybtn2={"Learn More"}/>
            </div> */}
        </div>
   </section>
  )
}
