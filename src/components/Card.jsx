import React from 'react'

function Card() {
  return (
     <div className='border-2 rounded-lg w-100 m-5 p-5'>
            <img className='h-50 w-50 object-cover rounded-[50%]' src='https://plus.unsplash.com/premium_photo-1679513691474-73102089c117?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
            <h1 className='text-3xl'> Headphones</h1>
            <p className='p-3'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
            <button className='p-3 rounded-2xl bg-amber-500 text-amber-50'>view product</button>
           </div>
  )
}

export default Card