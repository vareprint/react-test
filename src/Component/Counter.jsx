import React, { useState } from 'react'


function App() {
  const [counter, setCounter]= useState(0);
  return (
    <div>
<h2>Count Is {counter}</h2>
<button onClick={()=>setCounter(prev=>prev+1)}>+</button>
<button onClick={()=>setCounter(prev=>prev-1)}>-</button>
<button onClick={()=>setCounter(0)}>0</button>
    </div>
    
  )
}

export default App