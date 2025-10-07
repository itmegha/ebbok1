import React, { Children, Suspense } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';
import 'bootstrap/dist/css/bootstrap.min.css';
// import App from './App';
// import App1 from './App1';
import { createBrowserRouter } from 'react-router-dom';
import { RouterProvider } from 'react-router';
import About from './Component/About';
// import Home from './Component/Home';
import Contactus from './Component/Contactus';
// import Reg from './Component/Reg';
import Login from './Component/Login';
import About2 from './Component/About2';
import Nav from './Component/Nav';
import Productd from './Component/Productd';
import About1 from './Component/About1';
import Error from './Component/Error';
import ThemeProvider from './Context/ThemeContext';
const Home  = React.lazy(()=>import('./Component/Home'));

const Reg  = React.lazy(()=>import('./Component/Reg'));

const router = createBrowserRouter([
  {
     index:"/",
     element:<Nav />,
     children:[
       { index:true,
        element:
        <React.Suspense>
        <Home />
        </React.Suspense>
       },
       { path:'/home',element:<Home />},
       { path:'/about',element:<About />},
       { path:'/contact',element:<Contactus />},
       { path:'/login',element:<Login />},
        { path:'/about1',element:<About1 />},
        { path:'/about2',element:<About2 />},
       { path:'/reg',element:
        <React.Suspense>
        <Reg />
        </React.Suspense>
       },
       {path:"/product/:pid",element:<Productd />},
       {path:"*",element:<Home />}
     ],
    //  errorElement:<Error />
  }, 
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ThemeProvider>
    <RouterProvider  router = {router}/>
  </ThemeProvider>
);


reportWebVitals();
