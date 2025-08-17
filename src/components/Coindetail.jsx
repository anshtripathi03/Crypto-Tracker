import React from "react";
import useData from "../hooks/UseData";
import { useParams } from "react-router-dom";


function Coindetail() {
    const { id: coinId } = useParams(); 
    console.log(coinId);
    if (!coinId) return <div>No coin ID provided</div>;

    const { info } = useData();
    if (!info || info.length === 0) return <div>Loading...</div>;

     const coin = info.find(c => c.id.toLowerCase() === coinId.toLowerCase());
     console.log(coin);
    if (!coin) return <div>Coin not found</div>;

    return (
        <div className="h-screen w-full px-14 py-4">
            <h1 className="text-center font-lato text-[3.7vw] p-5">{coin.name}</h1>
            <div className="w-full flex ">
                <div className="w-[70%] m-6">
                    <ul className="list-disc">
                    <li><h4 className="text-3xl m-2">Symbol : {coin.symbol} </h4></li>
                    <li><h4 className="text-3xl m-2">Current Price: {coin.current_price}</h4></li>
                    <li><h4 className="text-3xl m-2">24h Price Change:{coin.price_change_24h}</h4></li>
                    <li><h4 className="text-3xl m-2">Market Cap: {coin.market_cap}</h4></li>
                    <li><h4 className="text-3xl m-2">Total Supply: {coin.total_supply}</h4></li>
                    <li><h4 className="text-3xl m-2">Ath Percentage Change: {coin.ath_change_percentage}</h4></li>
                    </ul>
                </div>
                <div className="w-[25%] flex-col items-end">
                    <img className="border-white border-[2px] rounded-2xl border-solid w-[20.5vw] h-[20.5vw] p-5"src={coin.image} alt={coin.name} />
                </div>
            </div>
            <div className="mt-8 mx-8">
                <h2 className="text-4xl mb-8">What Is Cryptocurrency?</h2>

                <p className="text-[1.5vw]">Cryptocurrency is a form of digital or virtual currency that uses cryptography for security. Unlike traditional currencies issued by governments (fiat currencies), cryptocurrencies operate on decentralized networks based on blockchain technology. This decentralization makes them less susceptible to control or manipulation by central authorities.</p>
            </div>
        </div>
    )

}

export default Coindetail;