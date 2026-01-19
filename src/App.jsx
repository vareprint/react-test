import React, { useState } from 'react'

function App() {
  const [student, setStudent]= useState({
    name:'',
    address:'',
    phone:'',
    email:'',
    gender:'',
    hobbies:[],
    image:null
  });
  const hobbies =  ['cricket', 'football', 'reading']

 const handleInput = (e)=>{
    // const {name, value, checked, type, files}= e.target
  }

  const handleSubmit = (e)=>{
    e.preventDefault();
  }
  return (
    <div className='grid min-h-screen place-content-center bg-gray-400'>
      <div className='grid bg-white p-3 shadow-lg w-full'>
        <p className='text-[20px] underline'>Student Data</p>
        <form onSubmit={handleSubmit}>
        <div className='grid grid-cols-1'>
          <label className='font-bold'>Student Name:</label>
          <input type='text' className='border-1' name={student.name} value={student.name} onChange={handleInput}/>
        </div>

        <div className='grid grid-cols-1 mt-2'>
          <label className='font-bold'>Student Address:</label>
         <textarea className='border-1' name={student.address}></textarea>
        </div>

        <div className='grid grid-cols-2 mt-2 gap-5'>
          <div className='grid'>
            <label className='font-bold'>Phone:</label>
            <input type='number' name={student.phone} className='border-1' maxLength={10} />
          </div>
          <div className='grid'>
            <label className='font-bold'>Email:</label>
            <input type='text' name={student.email} className='border-1'  />
            </div>
        </div>


        <div className='grid grid-row-1 mt-2 gap-5'>
          <div className='flex grid-rows-1 gap-2'>
            <label className='font-bold'>Gender:</label>
            <input type='radio' className='!mt-[-13px]' value='male' name='gender' /><p>Male</p>
            <input type='radio' className='border-2 !mt-[-13px]' name='gender' value='female' /><p>Female</p>
            </div>
        </div>

        <div className='flex gap-4'>
          <label className='font-bold'>Hobbies:</label>
          {hobbies.map((item, index)=>(
            <label key={index}>
           <input type='checkbox' value={item} />{item}
           </label>
          ))}
        </div>

        <div className='grid mt-3'>
          <label className='font-bold'>Image</label>
         <input type='file' className='border'/>
        </div>
        <div className='grid mt-3'>
          <button className='text-black w-1/4 border-2 !bg-amber-500' >Submit </button>
        </div>
        </form>
      </div>
      <table>
        <thead>
        <tr>
          <th>Name</th>
          <th>Address</th>
          <th>Phone</th>
          <th>Email</th>
        </tr>
        </thead>
       <tbody>
        {student.length > 0 ? (
          student.map((item, index)=>(
            <tr key={index}>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
            </tr>
          ))
        ):(
          <tr>
            <p>No Data available</p>
          </tr>
        )}
        <tr>
         
        </tr>
        
       </tbody>
        
      </table>
    </div>
  )
}

export default App