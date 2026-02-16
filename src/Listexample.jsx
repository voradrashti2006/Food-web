

import React from "react"

const Listexample = () => {

    const arrayofObj = [{name : "demo" , age : 90} , {name : "cdmi" , age : 78} , {name : "test" , age : 34},{name : "exam" , age :45}]
  return (
    <div>
        <table border={1} >
            <tr >
                <td>name</td>
                <td>age</td>
                
            </tr>
            {/* {
                arrayofObj.map((item , index) => {
                    return (

                    )
                })
            } */}

            {
                arrayofObj.map((item , index) => (
                    <tr>
                        <td>{item.name}</td>
                        <td>{item.age}</td>
                    </tr>
                ))
            }
        </table>
    </div>
  );
}

export default Listexample;
