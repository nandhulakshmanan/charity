import React from 'react'
import pic1 from '../../Assets/team-1.jpg'
import pic2 from '../../Assets/team-2.jpg'
import pic3 from '../../Assets/team-3.jpg'
import pic4 from '../../Assets/team-4.jpg'
export default function Teambox() {
  return (
    <div className="teambottom">
        <div className='first'>
            <img src={pic1} alt="Image1" />
            <h3>Full Name</h3>
            <h4>Designation</h4>
        </div>
        <div className='first'>
            <img src={pic2} alt="Image2" />
            <h3>Full Name</h3>
            <h4>Designation</h4>
        </div>
        <div className='first'>
            <img src={pic3} alt="Image3" />
            <h3>Full Name</h3>
            <h4>Designation</h4>
        </div>
        <div className='first'>
            <img src={pic4} alt="Image4" />
            <h3>Full Name</h3>
            <h4>Designation</h4>
        </div>
      </div>
  )
}
