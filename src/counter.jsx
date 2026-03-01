import { useState } from "react";

export default function Counter(){
    const [count,setCount] = useState(0)

    return <>
    <div>day 0 changes</div>
     <div>{count}</div>
     <button onClick={()=>setCount(x=>++x)}>
        +
     </button>
    </>
}