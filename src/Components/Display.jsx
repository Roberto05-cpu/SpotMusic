import React, { useEffect, useRef } from 'react'
import HeadDisplay from './HeadDisplay'
import { Route, Routes, useLocation } from 'react-router-dom'
import DisplayHome from './DisplayHome'
import AlbumSongs from './AlbumSongs'
import { albums } from '../assets/assets'

const Display = () => {

  const location = useLocation()
  const isAlBum = location.pathname.includes("album")
  const idAlbum = isAlBum ? location.pathname.slice(-1) : ""
  const bgColor = albums[Number(idAlbum)].bgColor
  const displayRef = useRef()

 useEffect(() => {
    if (isAlBum) {
    displayRef.current.style.background = `linear-gradient(${bgColor}, #eff6ff)`
    } else {
    displayRef.current.style.background = `#eff6ff`
    }
 })

  return (
    <div ref={displayRef} className='overflow-y-auto w-[100%]'>
        <HeadDisplay/>
        <Routes>
            <Route path='/' element={<DisplayHome/>}/>
            <Route path='/album/:id' element={<AlbumSongs/>}/>
        </Routes>
    </div>
  )
}

export default Display