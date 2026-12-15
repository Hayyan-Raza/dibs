import { useState } from "react";
import Searchbar from "./Searchbar"
import Logo from "./Logo"

export default function (){

    return(

        <>
            <nav className="bg-black"> 
                <div>
                   <Logo/>
                </div>
                <ul className="flex justify-center align-middle items-center">
                    <li> 
                        <Searchbar/>
                    </li>
                </ul>
            </nav>
        </>

    )



}