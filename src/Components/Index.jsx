import React from "react";
import { NavLink } from "react-router-dom";


function Index(){
    return <div className="flex justify-between mt-8 ml-7">
        <div className="flex"> 
            <h1 className="text-4xl ml-2 mt-3">LOGO</h1>
              </div>
            <div className=" flex gap-10">
    <ul className="flex gap-11 text-4xl pr-20">
        
              <NavLink to="/"> <li className="bg-blue-500 px-14 py-2 rounded-lg text-white">Home</li> </NavLink> 
               <NavLink to="/about" > <li className="bg-green-500 px-14 py-2 rounded-lg text-white">About</li> </NavLink>
             <NavLink to="/contact">   <li className="bg-blue-500 px-14 py-2 rounded-lg text-white">Contact</li> </NavLink>
            </ul>
            </div>
        
      
    </div>
}




export default Index