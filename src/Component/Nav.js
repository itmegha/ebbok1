import { NavLink, Outlet } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";
import { useContext } from "react";
import Light from '../icons/light_mode_24dp_434343_FILL0_wght400_GRAD0_opsz24.svg';
import Dark from '../icons/contrast_24dp_434343_FILL0_wght400_GRAD0_opsz24.svg';


// #DB7093
// #DA70D6
// #9966CC
function Nav(){

   const {theme,setTheme} = useContext(ThemeContext);
         console.log(theme);

    let myStyle = {};
    if(theme === 'light'){
        myStyle = {
          background:'#DB7093'
        }
    } 
    else if(theme === 'dark'){
        myStyle = {
          background:'#9966CC'
        }
    }    
    return(<>
    <header>
         <nav className="navbar navbar-expand-sm
           navbar-light"
           style={myStyle}
          //  onClick={()=>setTheme('dark')}
           >
  <div className="container-fluid">
    <ul className="navbar-nav">
      <li className="nav-item">
        <NavLink className="nav-link active" to={"/home"}>Home</NavLink>
      </li>
     <li className="nav-item">
        <NavLink className="nav-link" to={"/about"}>About</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to={"/contact"}>Contact</NavLink>
      </li>
     <li className="nav-item">
        <NavLink className="nav-link" to={"/reg"}>Register</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to={"/login"}>Login</NavLink>
      </li>
      <li className="nav-item">
        <NavLink className="nav-link" to={"/about1"}>About1</NavLink>
      </li>
       {
        theme === 'light'
        ?(
           <img src={Light} 
            onClick={()=>setTheme('dark')}
            alt="light"
           />
        ):
        (
           <img src={Dark} 
            onClick={()=>setTheme('light')}
           alt="dark"
           />
        )
       }
     
     
    </ul>
  </div>
</nav>
    </header>
    <main>
        <Outlet />
    </main>
   
    </>)
}
export default Nav;