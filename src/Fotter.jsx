import Logo from './img/Logo.jpg';
import { FaFacebook } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

import Fotterimg from './img/Fotterimg.webp';

function Fotter() {
    return (
        <>
            <div className="fotter">
                <div className="logoimg">
                    <img src={Logo} alt="" />
                </div>
                <div className='fotter-top'>
                    <div className='Address'>
                        <h3>Address</h3>
                        <p>18/1, Arya Samaj Rd, Block 18,<br/>WEA, Karol Bagh, Delhi-05</p>
                    </div>
                    <div className='table'>
                        <h3>Book a table</h3>
                        <p>Separate Hall Available For<br/> Birthday, Kitty Parties 
                            &amp; Get<br/> Together
                        </p>
                        <h6><br/>+91 8006698006</h6>
                    </div>
                    <div className='hours'>
                        <h3>Opening hours</h3>
                        <p>Monday – Sunday<br/>
                         06.00 AM – 12.00 PM</p>
                    </div>
                    <div className='Partners'>
                        <h3>Our Delivery Partners</h3>
                        <div className='img'>
                            <img src={Fotterimg} alt="" />
                        </div>
                    </div>
                </div>
                <div className='fotter-bottom'>
                    <ul>
                        <li><a href="">Home</a></li>
                        <li><a href="">About Us</a></li>
                        <li><a href="">Menu</a></li>
                        <li><a href="">Gallery</a></li>
                        <li><a href="">Contact Us</a></li>
                    </ul>
                    <div className='text-icon'>
                        <div className='text'>
                            <p>Refund and Returns Policy</p>
                            <span>© 2023. Arya Bhavan. All rights reserved</span>
                        </div>
                        <div className='icon'>
                            <FaFacebook className='facebook' />
                            <FaInstagramSquare className='Instagram' />
                            <FaYoutube className='youtube' />
                            <FaTwitter className='Twitter' />
                            <FaLinkedin className='Linkedin' />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

export default Fotter;