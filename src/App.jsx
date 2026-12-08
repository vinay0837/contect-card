import React, { useState } from 'react'


const App = () => {
  const [name, setName] = useState('')
  const [num, setNum] = useState('')

  const [alluser, setAlluser] = useState([])


  const submitHandler = (e)=>{
    e.preventDefault()
    

setAlluser(prev => [...prev,{name,num}])
    console.log({name,num})
    

    setName('')
    setNum('')
  }

  return (
    <div>
      <form onSubmit={(e)=>{
        submitHandler(e)
      }}>
        <input type="text"
      required
      value={name}
      placeholder='Enter Name'
      onChange={(e)=>{
        console.log('Typing Name...')
      setName(e.target.value)
      }}
       />

      <input type="tel" 
      required
      value={num}
      placeholder='Enter Number'
      onChange={(e)=>{
        console.log('Typing Number...')
        setNum(e.target.value)
      }}
       />

       <button>Submit</button>
      </form>
    {alluser.map((user,index)=>{
 return <div className='flex items-center justify-between text-2xl px-7 h-15 w-100 bg-gray-800 mt-2 rounded-3xl'>
  <h1>{user.name}</h1>
  <h1>{user.num}</h1>
 </div>

    })}
      
    </div>
    
  )
}

export default App