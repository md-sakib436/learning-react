import { useState } from "react";

export default function Counter(){
    const [count,setCount] = useState(0)

    return <>
     <div>{count}</div>
     <button onClick={()=>setCount(x=>++x)}>
        +
     </button>
    </>
}