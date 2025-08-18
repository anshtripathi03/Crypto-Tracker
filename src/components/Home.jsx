import React from "react";
import Search from "./Search";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useData from "../hooks/UseData";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";


function Home() {
    const Navigate = useNavigate()
    const { info } = useData()
    const [order, setOrder] = useState(true)

    const marketranksort = info?.length ? [...info].sort((a, b) => a.market_cap_rank - b.market_cap_rank) : [];

    const switchtrue = () => { order ? console.log(nochange) : setOrder(prev => !prev) }
    const switchfalse = () => { order ? setOrder(prev => !prev) : console.log(nochange) }

    const pricefilterasc = info?.length ? [...info].sort((a, b) => a.current_price - b.current_price) : [];
    const pricefilterdec = info?.length ? [...info].sort((a, b) => b.current_price - a.current_price) : [];

    const [range, setRange] = useState("below")

    const Below = info?.filter((coin) => coin.current_price < 100) || [];
    const Between = info?.filter((coin) => coin.current_price >= 100 && coin.current_price <= 10000) || [];
    const Greater = info?.filter((coin) => coin.current_price >= 10000) || [];


    return (
        <>
            <h1 className='text-center font-lato md:text-[3vw] text-[5vw] md:p-4 p-2 '>Crypto Tracker Search</h1>
            <div className="flex justify-center">
                <label htmlFor="search" className="text-2xl p-3">Search :</label>
                <input
                    id="search"
                    type="text"
                    placeholder="Click here to search" className="text-black text-base border-solid border-[5px] mx-2 border-gray-400 px-4 bg-white rounded-sm outline-none"
                    onFocus={() => Navigate("/search")}
                />
            </div>
                <div className="flex my-4 h-[35vw] w-full justify-around">
                    <div className=" h-[33%] w-[32%]">
                        <h3 className="text-center py-4 text-3xl border-white border-b-[2px]">Market Cap Rank</h3>
                        <div className="flex relative">
                            <ul className="absolute p-3 top-0 max-h-[30vw] no-scrollbar overflow-y-auto list-none">
                                {marketranksort.length > 0 ? (
                                    marketranksort.map((coin) => (
                                        <li key={coin.id}>
                                            <div className="flex w-full m-2">
                                                <div className="flex-col w-[87%]">
                                                    <h2 className="text-xl">Coin: {coin.name} </h2>
                                                    <h3 className="text-xl">Market cap Rank: {coin.market_cap_rank}</h3>
                                                </div>
                                                <div className="flex-col items-end w-[10%]">
                                                    <img className="h-[3.2vw] w-[3.2vw]" src={coin.image} alt="" />
                                                </div>
                                            </div>
                                        </li>
                                    ))
                                ) : (
                                    <h2>Loading....</h2>
                                )}
                            </ul>
                        </div>
                    </div>
                    <div className=" h-[33%] w-[32%] mb-2">
                        <div className="flex-col">
                            <h3 className="text-center py-4 text-3xl border-white border-b-[2px]">Price Change</h3>
                            <div className="flex justify-around mt-1">
                                <button className={`text-5xl  ${order ? "text-green-500" : "text-white"}`} onClick={switchtrue}><i class="ri-arrow-up-circle-line"></i></button>
                                <button className={`text-5xl  ${order ? "text-white" : "text-green-500"}`} onClick={switchfalse}><i class="ri-arrow-down-circle-line"></i></button>
                            </div>
                            {order ? (
                                <div className="flex relative">
                                    <ul className="absolute p-3 top-0 max-h-[28vw] no-scrollbar overflow-y-auto list-none">
                                        {pricefilterasc.length > 0 ? (
                                            pricefilterasc.map((coin) => (
                                                <li key={coin.id}>
                                                    <div className="flex w-full m-2">
                                                        <div className="flex-col w-[87%]">
                                                            <h2 className="text-xl">Coin: {coin.name} </h2>
                                                            <h3 className="text-xl">Price Change: {coin.price_change_24h}</h3>
                                                        </div>
                                                        <div className="flex-col items-end w-[10%]">
                                                            <img className="h-[3.2vw] w-[3.2vw]" src={coin.image} alt="" />
                                                        </div>
                                                    </div>
                                                </li>
                                            ))
                                        ) : (
                                            <h2>Loading....</h2>
                                        )}
                                    </ul>
                                </div>
                            ) : (
                                <div className="flex relative">
                                    <ul className="absolute p-3 top-0 max-h-[28vw] no-scrollbar overflow-y-auto list-none">
                                        {pricefilterdec.length > 0 ? (
                                            pricefilterdec.map((coin) => (
                                                <li key={coin.id}>
                                                    <div className="flex w-full m-2">
                                                        <div className="flex-col w-[87%]">
                                                            <h2 className="text-xl">Coin: {coin.name} </h2>
                                                            <h3 className="text-xl">Price: {coin.current_price}</h3>
                                                        </div>
                                                        <div className="flex-col items-end w-[10%]">
                                                            <img className="h-[3.2vw] w-[3.2vw]" src={coin.image} alt="" />
                                                        </div>
                                                    </div>
                                                </li>
                                            ))
                                        ) : (
                                            <h2>Loading....</h2>
                                        )}
                                    </ul>
                                </div>
                            )}

                        </div>
                    </div>
                    <div className=" h-[33%] w-[32%] mb-2">
                        <div className="flex-col ">
                            <h3 className="text-center py-4 text-3xl border-white border-b-[2px]">Price Range</h3>
                            <div className="flex justify-around p-2 ">

                                <button className={`text-xl p-1 border-[1px] border-white rounded-lg ${range === "below" ? "border-green-500 text-green-500" : "border-white text-white"}`} onClick={() => setRange("below")}><i class="ri-arrow-left-s-line"></i><i class="ri-money-rupee-circle-line"></i>100</button>

                                <button className={`text-xl p-1 border-[1px] border-white rounded-lg ${range === "between" ? "border-green-500 text-green-500" : "border-white text-white"}`} onClick={() => setRange("between")}><i class="ri-arrow-left-s-line"><i class="ri-money-rupee-circle-line"></i>100 - <i class="ri-money-rupee-circle-line"></i>10,000</i><i class="ri-arrow-right-s-line"></i></button>

                                <button className={`text-xl p-1 border-[1px] border-white rounded-lg ${range === "greater" ? "border-green-500 text-green-500" : "border-white text-white"}`} onClick={() => setRange("greater")}><i class="ri-arrow-right-s-line"></i><i class="ri-money-rupee-circle-line"></i>10,000</button>

                            </div>
                            {range === "below" && (
                                <div className="flex relative">
                                    <ul className="absolute px-3 top-0 max-h-[30vw] no-scrollbar overflow-y-auto list-none">
                                        {Below.length > 0 ? (
                                            Below.map((coin) => (
                                                <li key={coin.id}>
                                                    <div className="flex w-full m-2">
                                                        <div className="flex-col w-[87%]">
                                                            <h2 className="text-xl">Coin: {coin.name} </h2>
                                                            <h3 className="text-xl">Current Price: {coin.current_price}</h3>
                                                        </div>
                                                        <div className="flex-col items-end w-[10%]">
                                                            <img className="h-[3.2vw] w-[3.2vw]" src={coin.image} alt="" />
                                                        </div>
                                                    </div>
                                                </li>
                                            ))
                                        ) : (
                                            <h2>Loading....</h2>
                                        )}
                                    </ul>
                                </div>
                            )}
                            {range === "between" && (
                                <div className="flex relative">
                                    <ul className="absolute px-3 top-0 max-h-[30vw] no-scrollbar overflow-y-auto list-none">
                                        {Between.length > 0 ? (
                                            Between.map((coin) => (
                                                <li key={coin.id}>
                                                    <div className="flex w-full m-2">
                                                        <div className="flex-col w-[87%]">
                                                            <h2 className="text-xl">Coin: {coin.name} </h2>
                                                            <h3 className="text-xl">Current Price: {coin.current_price}</h3>
                                                        </div>
                                                        <div className="flex-col items-end w-[10%]">
                                                            <img className="h-[3.2vw] w-[3.2vw]" src={coin.image} alt="" />
                                                        </div>
                                                    </div>
                                                </li>
                                            ))
                                        ) : (
                                            <h2>Loading....</h2>
                                        )}
                                    </ul>
                                </div>
                            )}
                            {range === "greater" && (
                                <div className="flex relative">
                                    <ul className="absolute px-3 top-0 w-full max-h-[30vw] no-scrollbar overflow-y-auto list-none">
                                        {Greater.length > 0 ? (
                                            Greater.map((coin) => (
                                                <li key={coin.id}>
                                                    <div className="flex w-full m-2">
                                                        <div className="flex-col w-[90%] ">
                                                            <h2 className="text-xl">Coin: {coin.name} </h2>
                                                            <h3 className="text-xl">Current Price: {coin.current_price}</h3>
                                                        </div>
                                                        <div className="flex-col items-end w-[15%]">
                                                            <img className="h-[3.2vw] w-[3.2vw]" src={coin.image} alt="" />
                                                        </div>
                                                    </div>
                                                </li>
                                            ))
                                        ) : (
                                            <h2>Loading....</h2>
                                        )}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </div>
                    
                </div>
        </>
    )
}

export default Home