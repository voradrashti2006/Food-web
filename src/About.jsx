import Userphoto from './img/Userphoto.jpg'
import Menuphoto from './img/Menuphoto.jpg'
import Header from './Header';
import Resipi from './Resipi.jsx';



function About() {
    return (
        <>
        {/* <Header> */}
            <h1>About<span>&nbsp;US</span></h1>


            <div className="myClass">
                <div className="myFirst1">
                    <p>“We believe in creating an unmatched experience by maintaining the highest 
                        standard of quality, hygiene, service and customer satisfaction.”</p>
                        <p>
                            <strong>Mr. Kailash Goenka,</strong>
                            <br></br>
                            <strong>Chairman &amp; M.D. Sankalp Group</strong>
                        </p>
                        <button>Read more</button>
                </div>
                <div className="myFirst2">
                    <img src={Userphoto} alt="" />
                </div>
            </div>

            <div className="myname">
                <div className="myimg">
                    <img src={Menuphoto} alt="" />
                </div>
                <div className="mybox">
                    <p>
                        <span>Serves unlimited authentic vegetarian barbecue & north Indian delicacy with the finest taste</span>
                        <button>Menu</button>
                    </p>
                </div>
            </div>

{/* </Header> */}
        </>
    );
}

export default About;