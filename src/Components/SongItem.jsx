import React, { useContext } from 'react'
import { PlayerContext } from '../Context/Context'

const SongItem = ({name, desc, image, id, duration}) => {

  const {playWithId} = useContext(PlayerContext)

  return (
    <div onClick={() => playWithId(id)} className='bg-white text-center w-[600px] rounded px-2 py-2 flex items-center gap-3 cursor-pointer'>
        <div className='flex gap-2 items-center w-[15%] pl-2'>
            <p>{id+1}</p>
            <img className='w-10 h-10' src={image} alt="" />
        </div>
        <h2 className='font-bold flex-1 w-[20%]'>{name}</h2>
        <p className='flex-1 w-[45%]'>{desc.slice(0, 20)}</p>
        <p className='flex-1 w-[20%]'>{duration}</p>
    </div>
  )
}

export default SongItem