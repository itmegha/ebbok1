import { useState } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { useContext } from "react";

function Login(){
    const {theme} = useContext(ThemeContext);
       console.log(theme);

     const[username,setUsername]= useState("megha");
    const onSubmitHandler = (event)=>{
        event.preventDefault();
        console.log(username);
    }

    const onchangeHandler = (event)=>{
        setUsername(event.target.value)
        console.log(username);
    }
    return (<>
        <form onSubmit={onSubmitHandler}>
            <input type="text"
            name="username"
            onChange={onchangeHandler}
            value={username}
             />
            <button>Submit</button>
        </form>
    </>)
}

export default Login;