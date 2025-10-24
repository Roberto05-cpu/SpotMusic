import React, { useContext } from 'react'
import { useParams } from 'react-router-dom'
import { albums, logos, songsData } from '../assets/assets'
import { FaPlay } from 'react-icons/fa6';
import { PlayerContext } from '../Context/Context';
import { FaPause } from 'react-icons/fa6';

const AlbumSongs = () => {

    const {id} = useParams()
    const albumId = albums[id]
    const {playWithId} = useContext(PlayerContext)

  return (
    <div className='max-h-[90vh] overflow-y-auto'>
        <div className='flex items-center gap-5 ml-7 mt-7'>
            <img className='w-[300px] h-[300px]' src={albumId.image} alt="" />
            <div className='flex flex-col items-start gap-1'>
                <p className='font-bold'>Playlist</p>
                <h1 className='text-7xl font-bold'>{albumId.name}</h1>
                <p className='font-semibold'>{albumId.desc}</p>
                <p className='flex items-center'>
                    <img className='w-8' src={logos.spotifyLogo} alt="" />
                    <span className='font-bold'>Spotify .</span>
                    1,323,154 likes .
                    <span className='font-bold'>08 songs</span>about 2 hr 30 min
                </p>
            </div>
        </div>
        <div className='w-[96%] ml-7 mt-10'>
            <div className='grid grid-cols-5 gap-5 font-bold w-[100%]'>
                <h2 className=''># Title</h2>
                <h2 className='ml-10'>Album</h2>
                <h2 className='ml-10'>Date Added</h2>
                <img className='w-4 ml-10' src={logos.clock} alt="" />
                <button className='ml-10 bg-blue-400 w-7 h-7 text-white font-bold rounded-[50%]'>Go</button>
            </div>
            <hr />
            <div className='flex flex-col gap-2 mt-1'>
                {
                songsData.map((item, index) => (
                    <div key={index} className='grid grid-cols-5 gap-5'>
                        <div className='flex items-center gap-1'>
                            <span>{item.id + 1}</span>
                            <img className='w-10 h-10' src={item.image} alt="" />
                            <p className='font-bold'>{item.name}</p>
                        </div>
                        <p className='ml-10'>Top 50 Global</p>
                        <p className=' ml-10'>5 days ago</p>
                        <p className='ml-10'>{item.duration}</p>
                        <FaPlay className='ml-10' onClick={() => playWithId(item.id)}/>
                    </div>
                ))
              }
            </div>
        </div>
    </div>
  )
}

export default AlbumSongs