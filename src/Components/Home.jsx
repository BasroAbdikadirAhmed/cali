import React from "react";
import imagaes from "../imgaes/download (2).jpeg"
function Home(){
    return <div className="flex justify-between mt-40">
        <div className="mt-10" >
            <h3 className="text-7xl hover:text-pink-800 ml-60 ">Welcome to My pages</h3>
            <h4 className="text-3xl pt-10 ml-40">Aniga wxaan ahay gabar baratay designka wxanaa horay <br /> usoo bartay graphic designka hdana waxan wadaaa web developer</h4>
        </div>

        <div>
            <img className="w-[600px] h-[600px] pr-10  " src={imagaes} alt="" />
        </div>
        <div>

            
        </div>
    </div>
}


export default Home