import React, { useMemo, useState } from 'react'

function Memo() {
    const [num, setNum]=useState(1);
    const [count, setCount]=useState(0);

    const factorial =useMemo(()=>{
        console.log("Calculating factorial...");
        let result = 1;
        for (let i = 1; i <= num; i++) result *= i;
        return result;
    }, [num]);
  return (
    <div>
      <h2>Factorial: {factorial}</h2>
        <input type='text' className='text' onChange={(e)=>setNum(e.target.value)} />
        <button onClick={() => setCount(c => c + 1)}>
        Re-render ({count})
      </button>
    </div>
  )
}


export default Memo