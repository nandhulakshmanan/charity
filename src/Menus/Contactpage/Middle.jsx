import React from 'react'
import Button1 from '../../Components/Commonbutton/Button1'
export default function Middle() {
  return (
    <section className='middlesec'>
        <div>
            <div className='mfirst'>
                <h4> Contact Us </h4>
                <h1>If You Have Any Query, Please Contact Us</h1>
                <p>The contact form is currently inactive. Get a functional and working contact form with Ajax & PHP in a few minutes. Just copy and paste the files, add a little code and you're done.
                    
                </p>
                 <form className='ff'> 
                    <input type="text" name="name" placeholder='Your Name' /> <br/>
                    <input type="email" name="email" placeholder='Your Email' /> <br/>
                    <input type="text" name="subject" placeholder='Subject' /> <br/>     
                    <textarea name="msg" placeholder='Message'></textarea>   
                    <Button1 Mybtn1={"Send Message"}/>  
                </form>
            </div>
        </div>

        <div className="embed-map-container">
             <iframe
                className="embed-map-frame"
                frameBorder="0"
                scrolling="no"
                marginHeight="0"
                marginWidth="0"
                src="https://maps.google.com/maps?width=500&height=400&hl=en&q=thanjavur&t=&z=14&ie=UTF8&iwloc=B&output=embed" >
            </iframe>
        </div>
    </section>
  )
}
