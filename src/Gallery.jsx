import Header from './Header';

import Gallery1 from './img/Gallery1.jpg';
import Gallery2 from './img/Gallery2.jpg';
import Gallery3 from './img/Gallery3.jpg';
import Gallery4 from './img/Gallery4.jpg';
import Gallery5 from './img/Gallery5.jpg';
import Gallery6 from './img/Gallery6.avif';
import Gallery7 from './img/Gallery7.jfif';
import Gallery8 from './img/Gallery8.webp';
import Gallery9 from './img/Gallery9.jpg';


function Gallery() {
    return (
        <>
        {/* <Header> */}
            <div className='gallery'>
                <h1>gallery</h1>
                <h2>Our Food Gallery</h2>
            </div>
            <div className='photo d-flex'>
                <div className='first'>
                    <img src={Gallery1}  alt="" />
                </div>
                <div className='second'>
                    <img src={Gallery2}  alt="" />
                </div>
                <div className='three'>
                    <img src={Gallery3}  alt="" />
                </div>
            </div>
            <div className='photo1 d-flex'>
                <div className='four'>
                    <img src={Gallery4}  alt="" />
                </div>
                <div className='Five'>
                    <img src={Gallery5}  alt="" />
                </div>
                <div className='Six'>
                    <img src={Gallery6}  alt="" />
                </div>
            </div>
            <div className='photo2 d-flex'>
                <div className='seven'>
                     <img src={Gallery7}  alt="" />
                </div>
                <div className='Eight'>
                   <img src={Gallery8}  alt="" />
                </div>
                <div className='Nine'>
                    <img src={Gallery9}  alt="" />
                </div>
            </div>
            {/* </Header> */}

        </>
    );
}

export default Gallery;