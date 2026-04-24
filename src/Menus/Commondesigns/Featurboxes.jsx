import React from 'react'
import './Commondesign.css';
import Button3 from '../../Components/Commonbutton/Button3';
export default function Featurboxes({fTitel,fPara}) {
  return (
    <div className="box">
        <div className='btn'><Button3 Mybtn3={"Education"}/>
        </div>
        <h4>{fTitel}</h4>
        <p>{fPara}</p>
        
    </div>
  )
}