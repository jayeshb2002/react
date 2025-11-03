import { useState } from "react"

function AdvancedCounter() {
    const [count,setCount] = useState(0);
    const increment = () => {
        setCount(count+1);
    }
    const decrement = () => {
        setCount(count==0 ? 0 : count-1)
    }
    const reset = () => {
        setCount(0);
    }
    const double = () => {
        setCount(count * 2)
    }
    return (
        <>
            <h2>Counter: {count}</h2>
            <button onClick={increment}>Increment</button>
            <button onClick={decrement}>Decrement</button>
            <button onClick={reset}>Reset</button>
            <button onClick={double}>Double</button>
        </>
    )
}

export default AdvancedCounter
