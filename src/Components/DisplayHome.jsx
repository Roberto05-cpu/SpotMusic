import React, { useContext } from "react";
import { albums, songsData } from "../assets/assets";
import AlbumItem from "./AlbumItem";
import SongItem from "./SongItem";
import { FiShuffle } from "react-icons/fi";
import { TbPlayerTrackPrevFilled } from "react-icons/tb";
import { FaPlay } from "react-icons/fa6";
import { FaPause } from "react-icons/fa6";
import { TbPlayerTrackNextFilled } from "react-icons/tb";
import { PlayerContext } from "../Context/Context";

const DisplayHome = () => {
  const {
    play,
    pause,
    playStatus,
    task,
    next,
    prev,
    seekBar,
    seekBg,
    time,
    seekSong,
  } = useContext(PlayerContext);

  return (
    <div>
      <div className="">
        <h1 className="font-bold ml-7 mt-3 text-[20px]">Billboard Albums</h1>
      </div>
      <div className="mt-3 ml-7 flex gap-3 overflow-auto">
        {albums.map((item, index) => (
          <AlbumItem
            key={index}
            id={item.id}
            name={item.name}
            desc={item.desc}
            image={item.image}
          />
        ))}
      </div>
      <div className="flex items-center gap-[500px]">
        <div className="">
          <h1 className="font-bold ml-7 mt-3 text-[20px]">Most Popular</h1>
          <p className="ml-7">08 Songs</p>
        </div>
        <div className="">
          <h1 className="font-bold text-[20px]">Now Playing</h1>
          <p>08 Items on the list</p>
        </div>
      </div>
      <div className="w-full flex gap-6">
        <div className="flex flex-col gap-1 ml-7 mt-2.5 max-h-[300px]">
          {songsData.map((item, index) => (
            <SongItem
              key={index}
              name={item.name}
              desc={item.desc}
              image={item.image}
              duration={item.duration}
              id={item.id}
            />
          ))}
        </div>

        <div className="mt-2.5 w-[590px] h-[320px] rounded bg-gray-100 flex flex-col gap-5 items-center ">
          <div className="mt-4 max-h-[300px] h-[280px] w-[400px] bg-white rounded-2xl flex flex-col items-center">
            <img
              className="w-40 h-40 rounded-[50%] mt-2 object-cover"
              src={task.image}
            />
            <h2 className="font-bold text-[15px] mt-1">{task.name}</h2>
            <p className="opacity-60">{task.desc}</p>
            <div
              ref={seekBg}
              onClick={seekSong}
              className="w-[80%] max-w-[500px] bg-gray-300 rounded-full cursor-pointer"
            >
              <hr
                ref={seekBar}
                className="h-1 border-none w-0 bg-blue-400 rounded-full"
              />
            </div>
            <div className="flex items-center justify-between w-[80%]">
              <span>
                {time.currentTime.minute}:{time.currentTime.second}
              </span>
              <span>{task.duration}</span>
            </div>
          </div>
          <div className="flex items-center justify-between w-[300px] mt-[-5px]">
            <FiShuffle />
            <TbPlayerTrackPrevFilled onClick={prev} />
            {playStatus ? (
              <FaPause onClick={pause} />
            ) : (
              <FaPlay onClick={play} />
            )}
            <TbPlayerTrackNextFilled onClick={next} />
            <FiShuffle />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisplayHome;
