import React from 'react'
import './Button.css';
import { Link } from 'react-router-dom'
export default function Button3({Mybtn3}) {
  return (
     <button className='btn3'> <Link to={"/"}> {Mybtn3}  </Link> </button>
  )
}