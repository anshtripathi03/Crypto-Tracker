import { useEffect, useId, useRef, useState } from "react";
import useData from "../hooks/UseData";
import { useNavigate } from "react-router-dom";
import Coindetail from "./coinDetail";

function Search() {
    const [inputShow, setInputShow] = useState("")
    const id = useId();
    const { info } = useData();
    const [displayCoin, setDisplayCoin] = useState([])
    const inputRef = useRef()
    const navigate = useNavigate()

    useEffect(() => {
        if (info && info.length > 0) {
            const filteredCoin = info.filter((coin) => coin.name.toLowerCase().includes(inputShow.toLowerCase()));
            setDisplayCoin(filteredCoin);
        } else {
            setDisplayCoin([]);
        }

        if (inputRef.current) {
            inputRef.current.focus();
        }

    }, [inputShow, info]);

    const handleCoinClick = (coinId) => {
        navigate(`/coindetail/${coinId}`);
    };


    return (
        <div className="flex justify-center relative p-7">
            <label htmlFor={id} className="text-4xl">Search :</label>
            <input id={id} type="text" ref={inputRef} placeholder="Type To search" value={inputShow} className="text-black text-xl border-solid border-[5px] mx-2 border-gray-400 px-2 py-1 bg-white rounded-sm outline-none"
                onChange={(e) => setInputShow(e.target.value)}

            />

            <ul className="absolute top-full max-h-[40vw] no-scrollbar overflow-y-auto list-none">
                {displayCoin.length > 0 ? (
                    displayCoin.map((coin) => (

                        <li key={coin.id} className="w-[50vw]">
                            <button
                                className="w-[100%]"
                                onClick={() => handleCoinClick(coin.id)}
                            >
                                <div className="flex w-[99.2%] border-[2px] m-1 border-solid  border-white rounded-lg bg-blend-color-burn text-left">
                                    <div className="flex-col w-[50%]">
                                        <h2 className="text-2xl m-2 line-clamp-1">{coin.name}</h2>
                                        <h4 className="text-base ml-2">Symbol: {coin.symbol}</h4>
                                        <h3 className="text-xl m-2">Market Cap Rank: {coin.market_cap_rank}</h3>
                                    </div>
                                    <div className="w-[50%] flex-col items-end p-4">
                                        <img className="h-[5vw] w-[5vw] justify-self-end" src={coin.image} alt="" />
                                    </div>
                                </div>
                            </button>
                        </li>
                    ))
                ) : (
                    <li>No Results Found</li>
                )}
            </ul>
        </div>
    );
}

export default Search;