import { Search, SlidersHorizontal } from "lucide-react";


export default function SearchBar(){
    return(
        <>
            <div className="flex justify-evenly border border-slate-300 rounded-2xl px-6 py-1 items-center">
                <Search size={20} color="#8E8E93"/>
                <input className="text-white select-none focus:outline-none px-2" type="search" placeholder="Airpods, Mobile, watches" />
                <SlidersHorizontal size={20} color="#8E8E93"/>            
            </div>
        </>
    )
} 