import React from 'react'
import './Footer.css';
export default function Footer() {
  return (
    <footer>
        <div className="footerbox">
            <h2>Charity's</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
                Tempore iure itaque nisi porro minima dolores! Id eos vel Lorem ipsum dolor sit amet consectetur adipisicing elit. Quaerat provident assumenda, molestiae nemo obcaecati explicabo repellat eligendi. Voluptatem assumenda tempora nisi at iste, error incidunt delectus aspernatur rem, consectetur accusantium?</p>

            <div className="icon">
                <span><i class="bi bi-file-earmark-music-fill"></i></span>
                <span><i class="bi bi-file-earmark-music-fill"></i></span>
                <span><i class="bi bi-file-earmark-music-fill"></i></span>
                <span><i class="bi bi-file-earmark-music-fill"></i></span>
            </div>    
        </div>
        <div className="footerbox">
            <h2>Address's</h2>
            <ul>
                <li><a href="#"> <i class="bi bi-file-earmark-music-fill"></i> 123 Street, New York, USA</a></li>
                <li><a href="#"><i class="bi bi-file-earmark-music-fill"></i> +012 345 67890</a></li>
                <li><a href="#"><i class="bi bi-file-earmark-music-fill"></i> info@example.com</a></li>
            </ul> 
        </div>
        <div className="footerbox">
            <h2>Quick links's</h2>
            <ul>
                <li><a href="#"> About</a></li>
                <li><a href="#"> About</a></li>
                <li><a href="#"> About</a></li>
            </ul> 
        </div>
    </footer>
  )
}
