import React, { Component } from 'react'
import './Header.css';
import { Link } from 'react-router-dom';
import Button2 from '../Commonbutton/Button2';
export default class Header extends Component {
  render() {
    return (
        <header>
            <div className="logo">
                <h2>Charity<span>'S</span></h2>
                <div className="humbburger"><i class="bi bi-list"></i></div>
            </div>
            <div className="menus">
                <ul>
                    <li><Link to={'/'}>Home</Link></li>
                    <li><Link to={"/about"}>About</Link></li>
                    <li><Link to={'/Cause'}>Causes</Link></li>
                    <li><Link to={'/service'}>Serives</Link></li>
                    <li><Link to={'/contact'}>Contact</Link></li> 
                    <li> <Button2 Mybtn2={"Donate Now"} /> </li>  
                    {/* <li className='btn'><Link to={'.donate'}>Donate Now <i class="bi bi-arrow-right-circle-fill"></i></Link></li> */}
                </ul>
            </div>
        </header>
    )
  }
}
