import Carousel from "react-bootstrap/Carousel";
import First from "./img/First.jpg";
import Second from "./img/Second.jpg";
import Three from "./img/Three.jpg";
import Four from "./img/Four.jpg";
import Five from "./img/Five.jpg";
import Header from './Header';
import Slider from "react-slick";

function Home() {
    const settings = {
    autoplay: true,
    speed: 2000,
    autoplaySpeed: 2000,
  };
  return (
    <>
     
        <Carousel fade>
          <Carousel.Item>
            <img className="image" src={First} alt="first silder" />
            <Carousel.Caption>
              <h2>Come join us for a magical experience.</h2>
              <h2>When Flavours meet Passion.</h2>
              <button className="button">View Menu</button>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img className="image" src={Second} alt="second silder" />
            <Carousel.Caption>
              <h2>Our dishes will soothe your eyes, nourish</h2>
              <h2>your palate and gratify your soul</h2>
              <button className="btn">Book A Table</button>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img className="image" src={Three} alt="third silder" />
            <Carousel.Caption>
              <h2>A ticket to a heavenly food experience.</h2>
              <h2>Best place for family dinner and lunch.</h2>
              <button className="button">View Menu</button>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img className="image" src={Four} alt="four silder" />
            <Carousel.Caption>
              <h2>Fascinating Food + Admirable Ambience + </h2>
              <h2>Significant Staff = India Restaurant</h2>
              <button className="btn">Book A Table</button>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img className="image" src={Five} alt="five silder" />
            <Carousel.Caption>
              <h2>Add a special touch to your regular days</h2>
              <h2>with our delicious dishes.</h2>
              <button className="button">View Menu</button>
            </Carousel.Caption>
          </Carousel.Item>
        </Carousel>
      
    </>
  );
}

export default Home;