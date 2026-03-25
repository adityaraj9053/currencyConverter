import { useEffect, useState } from "react";

/** Functionality of this hook:
 * 
Takes a currency code (like "usd", "inr", "eur") as input.

Fetches the latest currency exchange rates for that currency from a free API.

Stores the fetched data in a React state (data).

Re-fetches automatically whenever the currency argument changes.

Returns the exchange rate object so other components can use it.
 */
function useCurrencyInfo(currency){

    const [data, setData] = useState({}); //{} -> if funct return null, then no crash
    // useEffect runs after the component renders. In this case, it fetches currency data whenever the 'currency' value changes.
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
    // above link will provide info in string not in json, but we wantjson
        .then((res) => res.json())
    // now, i want value of currency of particular
        .then((res) => setData(res[currency]))
        console.log(data);
        
    }, [currency])
    console.log(data);
    return data;
}

export default useCurrencyInfo;