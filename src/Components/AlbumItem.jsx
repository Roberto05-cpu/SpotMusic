import React from 'react'
import { useNavigate } from 'react-router-dom'

const AlbumItem = ({name, desc, image, id}) => {

    const navigate = useNavigate()

  return (
    <div onClick={() => navigate(`/album/${id}`)} className='flex flex-col items-start gap-2 cursor-pointer hover:bg-indigo-100'>
        <img className='rounded-[10px] h-[210px] p-2 px-2 min-w-[180px] w-[230px] object-cover' src={image} alt="" />
        <div className='ml-2'>
            <h2 className='font-bold'>{name}</h2>
            <p className='opacity-50'>{desc.slice(0, 20)}</p>
        </div>
    </div>
  )
}

export default AlbumItem