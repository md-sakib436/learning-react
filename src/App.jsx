import React,{ useState } from 'react'

import './App.css'
import Counter from './counter'

// function app(){
//   return <React.Fragment>
//     <h1>hii</h1>
//     <h2>byyy</h2>
//   </React.Fragment>
// }
        //same//  <>=react.fragment
// function app(){
//   return <>
//     <h1>hii</h1>
//     <h2>byyy</h2>
//   </>
// }

// function app(){
//   let name ="neha"
//   function add(){
//     let n1= 4;
//     let n2= 5
//     console.log(n1 +n2);
//   }
//   return <>
//     <h1>ny name is :{name}</h1>
//     <h1>hii</h1>
//     <h2>byyy</h2>
//     <button onClick={()=>add()}>add</button>
//   </>
// }

// function app(){
//   let [count, setCount]=useState(1)
//   console.log("component render");
   
//   function check(){
//   setCount(count+1)
//   }
//   return <>
//     <h1>counter:{count}</h1>
//     <h1>hii</h1>
//     <h2>byyy</h2>
//     <button onClick={()=>check()}>add</button>
//   </>
//   }
  


// export default App


//=================================
               


// const app = ()=>{
//   let obj = {
//     backgroundColor:"red",
//     color:"white"
//   }
//   return(
//     <react.fragment>
//       <h1 style={obj}>hell react....!</h1>
//     </react.fragment>
//   )
// }

// const App = ()=>{
//   let obj = {
    // backgroundColor:"red",
    // color:"white"
//   }
//   return(
//     <react.fragment>
//       <h1 style={obj }>hell react....!</h1>
//     </react.fragment>
//   )
// }

// const App=()=>{
//   let [count,setCount]=useState(0)
//   function incre(){
//     setCount(count+1)
//   }
//   return(
//     <>
//     <h1>Count: {count}</h1>
//     <button onClick={incre}>increment</button>
//     </>
//   )
// }




///==========================================================
                //26/02/26
function App(){
//  let [count,setcount]=useState(0)

//  let obj ={                            //css
//   backgroundColor:"red",
//   color :"white"
//  }
//  function checkData(){
//     console.log("clicking")
//     setcount()
//  }
 return(
    <Counter/>
//   <>
//   <h1 style={{backgroundColor:"red" , color:"white"}}>sakib</h1>         
//   <h1>Counter{count}</h1>
//   <button onClick={checkData}>Click me</button>
//   </>
 )
}

export default App 


