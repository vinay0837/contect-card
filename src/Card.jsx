import React from 'react'

const Card = (props) => {
  return (
    <div className="w-[300px] h-80 rounded-xl py-8 px-8 flex items-center flex-col text-center bg-gray-700 m-2">
   <img className='h-20 w-20 rounded-full object-cover object-center ' src={props.elem.image} alt="" />
   <h1 className='text-2xl mt-2 font-semibold'>{props.elem.name}</h1>
   <h5 className='text-base text-blue-500 text-lg font-semibold my-3 '>{props.elem.role}</h5>
   <p className='text-sm font-medium leading-tight'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eveniet, rerum.</p>
   <button className='px-4 py-2 rounded bg-red-600 text-xm cursor-pointer active:scale-95 text-white font-semibold mt-3'
    onClick={()=>{
     props.deleteHandler(props.idx)
    console.log('Remove')
   }}>Remove</button>
  </div>
  )
}

export default Card