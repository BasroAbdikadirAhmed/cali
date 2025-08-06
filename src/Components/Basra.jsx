import React from "react";
import { Link } from "react-router-dom";


function Basra(){
    return  <div className="flex justify-between bg-blue-800 h-32">
        <div>
            <ul className="text-6xl hover:text-pink-500 text-white ml-10 mt-7">React My page</ul>
        </div>
        <div>
            <ul className="flex gap-10 pr-20 text-3xl text-white mt-7">
              <Link> <li>Home</li></Link> 
                <li>About</li>
                <li>Contact</li>
            </ul>
        </div>
        
    </div>
}


export default Basra