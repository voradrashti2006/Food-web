

//  run time change => state
//  get , set
// int , float , string . object , array , arrayobject , empty , null

import { useState } from "react";

const StateExample = () => {
    const[text , setText] = useState('Hello')
    const[no , setNo] = useState(0)




    const handleData = () => {
        setText('Good morning')
    }
    
    const handleData1 = () => {
        setText('Good afternoon')
    }

    const handleData2 = () => {
        setText('Good Evening')
    }

    const handleData3 = () => {
        setText('Good Night')
    }





    const handlenumber = () => {
        setNo(no + 1)
    }

    const handlenumber1 = () => {
        setNo(no - 1)
    }
    const handlenumber2 = () => {
        setNo(no + 5)
    }
    const handlenumber3 = () => {
        setNo(no - 5)
    }



    return(
    <>
    
    <h1>{text}</h1>
    <h1>{no}</h1>

    <button onClick={handleData}>Good morning</button>
    <button onClick={handleData1}>Good afternoon</button>
    <button onClick={handleData2}>Good Evening</button>
    <button onClick={handleData3}>Good Night</button>

    <button onClick={handlenumber}>+++++++++++</button>
    <button onClick={handlenumber1}>-----------</button>
    <button onClick={handlenumber2}>+++++++++++5</button>
    <button onClick={handlenumber3}>-----------5</button>

    </>
   )
}



export default StateExample;