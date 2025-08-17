import { useEffect, useState } from "react";

function useData(){
    const [info, setInfo] = useState(null)

    useEffect(() => {

    fetch(`https://api.coingecko.com/api/v3/coins/markets?vs_currency=inr`)
    .then((res) => (res.json()))
    .then((res) => {
        setInfo(res)
    }).catch((err) => (console.error(err)))

},[]);

    return {info};
}

export default useData;