import React from 'react'
import './Commondesign.css';
import Button2 from '../../Components/Commonbutton/Button2';
export default function Whatwedoboxe({wTitel,wPara}) {
  return (
    <div className="doboxe">
        <div className="icon"><i class="bi bi-book"></i></div>
        <h2>{wTitel}</h2>
        <p>{wPara}</p>
        <Button2 Mybtn2={"Learn More"}/>
    </div>
  )
}
