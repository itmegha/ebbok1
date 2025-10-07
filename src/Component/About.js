import { useState } from "react";


function About(){
   const [cnt,setCnt] = useState(0);

  const onClickHandle = ()=>{
    setCnt(cnt+1);
   }
    return (<>
        <p>This is About Page1<button
        onClick={onClickHandle}
        >{cnt}</button></p>
    </>)
}

export default About;