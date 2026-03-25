import {useState} from 'react'
import {InputBox}  from './components'
import useCurrencyInfo from './hooks/currencyInfo.js'
import './index.css'
function App() {
  /**1. functionality of change amount 
   * 2. functionality of setting "from"
   * 3. functionality of setting "To"
   * 4. functionality of giving "converted amount"
   * 5. use currency hook for  changing the value of currencies
   * 6. json file have hep-value pair. we want key
   * 7. swapping
   * 8. Amount user have written, multiply it
   */
  const [amount, setAmount] = useState(0);
  const [From, setFrom] = useState("usd");
  const [To, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(From)

  // we don't want json format data, we want key-value pair type functionalitty
  const options = Object.keys(currencyInfo)

  const swap = () => {
    setTo(From)
    setFrom(To)
    setAmount(convertedAmount)
    setConvertedAmount(amount)
  }
  const convert = () => {
    setConvertedAmount(currencyInfo[To] * amount)
  }
  
   return (
        <div
            className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg')`,
            }}
        >
            <div className="w-full">
                <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            convert()
                        }}
                    >
                        <div className="w-full mb-1">
                            {/** Give the values of all te field you have provided in InputBox */ }
                            <InputBox
                                label="From"
                                amount={amount}
                                onAmountChange={(amount) => setAmount(amount)}
                                onCurrencyChange={(currency) => setAmount(currency)}
                                currencyOptions = {options}
                                selectCurrency = {From}
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                                onClick={swap}
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amount={convertedAmount}
                                
                                onCurrencyChange={(currency) => setTo(currency)}
                                currencyOptions = {options}
                                selectCurrency = {From}
                                amountDisable
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                            Convert {From.toUpperCase()} to {To.toUpperCase()}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
  }

export default App
