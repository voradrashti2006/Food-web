

import Second from './Second'

// const First = () =>{
//     return(
//         <>
//         {<h1 style={{color:'cadetblue',textAlign:'center',background:'lightskyblue',fontSize:'35px'}}>check first file</h1>}
//         {/* <Second></Second> */}
//         </>
//     )
// }

// export default First  

const First = () => {
  return (
    <>
      {
        <h2 style={{ textAlign: "center", textTransform: "uppercase" }}>
          Offered Courses
        </h2>
      }
      {/* { <h2 style={{color:'green', textAlign:'center',backgroundColor:'pink',height:'40px'}}>open first file</h2> } */}
      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
          marginLeft: "60px",
        }}
      >
        <div>
          <img
            style={{ borderRadius: "10px" }}
            src="https://www.cdmi.in/courses@1x/_0045_Android.webp"
            alt=""
          />
          <h3 style={{marginLeft:"10px"}}>Android Development
          <button
            style={{
              color: "white",
              backgroundColor: "navy",
              padding: "10px 10px 10px 10px",
              border: "none",
              borderRadius: "5px",
            marginLeft:"30px"  
            }}
          >
            Know More..!
          </button>
          </h3>
        </div>

        <div>
          <img
            style={{ borderRadius: "10px" }}
            src="https://www.cdmi.in/courses@1x/3d-ANIMATION_(1).webp"
            alt=""
          />
          <h3 style={{marginLeft:"10px"}}>3D Animation
            <button
            style={{
              color: "white",
              backgroundColor: "navy",
              padding: "10px 10px 10px 10px",
              border: "none",
              borderRadius: "5px",
            marginLeft:"30px"  
            }}
          >
            Know More..!
          </button>
           </h3>
        </div>

        <div>
          <img
            style={{ borderRadius: "10px" }}
            src="https://www.cdmi.in/courses@1x/laravel-training-institute.jpg"
            alt=""
          />
          <h3 style={{ marginLeft:"10px"}}>Laravel Training Institute
            <button
            style={{
              color: "white",
              backgroundColor: "navy",
              padding: "10px 10px 10px 10px",
              border: "none",
              borderRadius: "5px",
            marginLeft:"30px"  
            }}
          >
            Know More..!
          </button>
           </h3>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
          marginLeft: "60px",
          paddingTop: "20px",
        }}
      >
        <div>
          <img
            style={{ borderRadius: "10px" }}
            src="https://www.cdmi.in/courses@1x/_0031_desktop-app.webp "
            alt=""
          />
          <h3 style={{ marginLeft:"10px"}}>Trendy courses
           <button
            style={{
              color: "white",
              backgroundColor: "navy",
              padding: "10px 10px 10px 10px",
              border: "none",
              borderRadius: "5px",
            marginLeft:"30px"  
            }}
          >
            Know More..!
          </button>
           </h3>
        </div>

        <div>
          <img
            style={{ borderRadius: "10px" }}
            src="https://www.cdmi.in/courses@1x/_0053_8_SolidWorks.webp"
            alt=""
          />
          <h3 style={{marginLeft:"10px" }}>civil-mech.Engineering
            <button
            style={{
              color: "white",
              backgroundColor: "navy",
              padding: "10px 10px 10px 10px",
              border: "none",
              borderRadius: "5px",
            marginLeft:"30px"  
            }}
          >
            Know More..!
          </button>
           </h3>
        </div>

        <div>
          <img
            style={{ borderRadius: "10px" }}
            src="https://www.cdmi.in/courses@1x/business-marketing-thumb2.jpg"
            alt=""
          />
          <h3 style={{ marginLeft:"10px"}}>Business-development
           <button
            style={{
              color: "white",
              backgroundColor: "navy",
              padding: "10px 10px 10px 10px",
              border: "none",
              borderRadius: "5px",
            marginLeft:"30px"  
            }}
          >
            Know More..!
          </button>
           </h3>
        </div>
      </div>
      <div
        style={{
          display: "flex",
          gap: "30px",
          alignItems: "center",
          marginLeft: "60px",
          paddingTop: "20px",
        }}
      >
        <div>
          <img
            style={{ borderRadius: "10px" }}
            src="	https://www.cdmi.in/courses@1x/_0009_React-Native.webp "
            alt=""
          />
          <h3 style={{ marginLeft:"10px"}}>React Native Course in Surat
            <button
            style={{
              color: "white",
              backgroundColor: "navy",
              padding: "10px 10px 10px 10px",
              border: "none",
              borderRadius: "5px",
            marginLeft:"30px"  
            }}
          >
            Know More..!
          </button>
           </h3>
        </div>
        <div>
          <img
            style={{ borderRadius: "10px" }}
            src="https://www.cdmi.in/courses@1x/Data-Science_Thumb.webp"
            alt=""
          />
          <h3 style={{ marginLeft:"10px" }}>Master In Data Science
           <button
            style={{
              color: "white",
              backgroundColor: "navy",
              padding: "10px 10px 10px 10px",
              border: "none",
              borderRadius: "5px",
            marginLeft:"30px"  
            }}
          >
            Know More..!
          </button>
           </h3>
        </div>
        <div>
          <img
            style={{ borderRadius: "10px" }}
            src="https://www.cdmi.in/courses@1x/_0043_ASP_NET.webp"
            alt=""
          />
          <h3 style={{ marginLeft:"10px"}}>Master In ASP.net development
           <button
            style={{
              color: "white",
              backgroundColor: "navy",
              padding: "10px 10px 10px 10px",
              border: "none",
              borderRadius: "5px",
              marginBottom: "5px",
              marginLeft:"35%"
            }}
          >
            Know More..!
          </button>
          </h3>
        </div>
      </div>
    </>
  );
};

export default First;

