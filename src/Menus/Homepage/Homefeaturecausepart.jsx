import React from 'react'
import './Home.css';
import Featurboxes from '../Commondesigns/Featurboxes';
import imag1 from '../../Assets/banner1.jpg';
import imag2 from '../../Assets/banner2.jpg';
import imag3 from '../../Assets/banner3.jpg';
import Fimsg from '../Commondesigns/Fimsg';


export default function Homefeaturecausepart() {
  return (
    <section className='fcauses'>
      <div className='data'>
        <h3> Feature Causes </h3>
        <h1>Every Child Deserves The Opportunity To Learn</h1>
      </div>
        <div>
           <div className="causebox">
            <Featurboxes fTitel={"Education For African Children"} fPara={"Tempor erat elitr rebum at clita dolor diam ipsum sit diam amet diam et eos"} /> 
            <Featurboxes fTitel={"Education For African Children"} fPara={"Tempor erat elitr rebum at clita dolor diam ipsum sit diam amet diam et eos"} /> 
            <Featurboxes fTitel={"Education For African Children"} fPara={"Tempor erat elitr rebum at clita dolor diam ipsum sit diam amet diam et eos"} /> 
          </div>
          <div className="fbox">
            <Fimsg/>
            <Fimsg/>
            <Fimsg/>
          </div>
        </div>
     
    </section>
  )
}
