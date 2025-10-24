import React from 'react'
import { FaSearch } from 'react-icons/fa';
import { AiOutlineSetting } from 'react-icons/ai';
import { FaRegBell } from 'react-icons/fa';

const HeadDisplay = () => {
  return (
    <div className='mt-4 ml-2 flex items-center justify-between'>
        <div className='flex items-center ml-1'>
            <FaSearch style={{position: 'relative', left: '30px'}}/>
            <input className='md:w-[400px] w-[200px] h-[40px] pl-12 rounded-full bg-white' type="text" placeholder='Search for song...'/>
        </div>
        <div className='flex items-center gap-2 mr-10'>
            <FaRegBell/>
            <AiOutlineSetting/>
            <button className='bg-red-500 text-white text-center font-bold px-2 py-1 rounded-full cursor-pointer'>Create Premium</button>
        </div>
    </div>
  )
}

export default HeadDisplay