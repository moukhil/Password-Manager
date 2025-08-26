import React from 'react'

const navBar = () => {
  return (
    <nav className='flex justify-around items-center w-full h-16 bg-gray-800 text-white'>
        <div className="logo font-bold text-2xl">
            <p><span className='text-green-600'>&lt;</span>Pass<span className='text-green-600'>OP/&gt;</span></p>
        </div>
        <div className="tag">
          <ul className="tag flex items-center gap-10 font-bold text-lg">
            <li className='hover:text-xl cursor-pointer'>Home</li>
            <li className='hover:text-xl cursor-pointer'>About</li>
            <li className='hover:text-xl cursor-pointer'>Contact</li>
          </ul>
        </div>
    </nav>
  )
}

export default navBar
