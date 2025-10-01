import { useState } from "react";

export default function Counter() {

    const [Count, setCount] = useState(0);

    return (
        <div>
            <div className="counter">{Count}</div>
            <button onClick={() => { setCount(Count + 1) }}>Incrementa!</button>
            <button onClick={() => { setCount(Count - 1) }}>Decrementa!</button>
        </div>
    )
}