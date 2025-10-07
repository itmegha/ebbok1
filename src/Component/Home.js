import { useContext } from "react";
import App1 from "../App1";
import About from "./About";
import { ThemeContext } from "../Context/ThemeContext";
function Home(){

    const {theme} = useContext(ThemeContext);
    console.log(theme);
    const data = [
        {
           id:101,
           name:"megha"
        },
        {
         id:1011,
           name:"megha1"
        }
    ]
    console.log(data);
    return (<>
        <p>This is Home Page</p>
                {/* <>
                    <p>{data[0].id}</p> <About />
                    <p>{data[1].name}</p> <About />
                   
                </> */}
        <App1 />
    </>)
}

export default Home;