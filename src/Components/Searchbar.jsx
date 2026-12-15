import { Search, SlidersHorizontal } from "lucide-react";


export default function SearchBar(){
    return(
        <>
            <div className="flex justify-evenly border border-gray-300 rounded-2xl px-3 py-1 items-center">
                <Search size={20} color="white"/>
                <input className="text-white select-none focus:outline-none px-2" type="search" placeholder="Airpods, Mobile or anything" />
                <SlidersHorizontal size={20} color="white"/>            
            </div>
        </>
    )
} 