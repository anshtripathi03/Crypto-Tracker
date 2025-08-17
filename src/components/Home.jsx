import React from "react";
import Search from "./Search";
import { useNavigate } from "react-router-dom";

function Home() {
    const Navigate = useNavigate()

    return (
        <>
            <h1 className='text-center font-lato text-[3vw] p-4 '>Crypto Tracker Search</h1>
            <div className="flex justify-center">
                <label htmlFor="search" className="text-2xl p-3">Search :</label>
                <input
                id="search"
                type="text"
                placeholder="Click here to search"className="text-black text-base border-solid border-[5px] mx-2 border-gray-400 px-4 bg-white rounded-sm outline-none"
                onFocus={() => Navigate("/search")}
            />
            </div>
        </>
    )
}

export default Home