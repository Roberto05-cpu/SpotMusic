import { createContext, useEffect, useRef, useState } from "react";
import { songsData } from "../assets/assets";

export const PlayerContext = createContext()

const PlayerContextProvider = (props) => {

    const audioRef = useRef()
    const seekBar = useRef() 
    const seekBg = useRef()
    const [playStatus, setPlayStatus] = useState(false)
    const [task, setTask] = useState(songsData[0])
    const [time, setTime] = useState({
        currentTime: {
            minute: 0,
            second: 0
        },
        totalTime: {
            minute: 0,
            second: 0
        }
    })

    const play = () => {
        audioRef.current.play()
        setPlayStatus(true)
    }

    const pause = () => {
        audioRef.current.pause()
        setPlayStatus(false)
    }

    const playWithId = async (id) => {
        const songId = songsData[id]
        await setTask(songId)
        play()
    }

    const next = async () => {
        task.id < songsData.length ? await setTask(songsData[task.id + 1]) : await setTask(songsData[0])
        play()
    }

    const prev = async () => {
        task.id > 0 ? await setTask(songsData[task.id - 1]) :
        await setTask(songsData[7])
        play()
    }

    const seekSong = (e) => {
        audioRef.current.currentTime = ((e.nativeEvent.offsetX/seekBg.current.offsetWidth)*audioRef.current.duration)
    }

      useEffect(() => {
       setTimeout(() => {

          audioRef.current.ontimeupdate = () => {

            seekBar.current.style.width = (Math.floor(audioRef.current.currentTime/audioRef.current.duration *100)) + "%"

            setTime({
                currentTime: {
                    minute: Math.floor(audioRef.current.currentTime/60),
                    second: Math.floor(audioRef.current.currentTime%60)
                }, 
                totalTime: {
                    minute: Math.floor(audioRef.current.duration/60),
                    second: Math.floor(audioRef.current.duration%60)
                }
            })
        }

       }, 1000)
    }, [audioRef])

    const valueContext = {
        audioRef, seekBar, seekBg,
        playStatus,
        task, setTask,
        play, pause, playWithId,
        next, prev,
        time,
        seekSong
    }

    return (
        <PlayerContext.Provider value={valueContext}>
            {props.children}
        </PlayerContext.Provider>
    )
}

export default PlayerContextProvider