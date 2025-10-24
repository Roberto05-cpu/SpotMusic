import React from "react";
import img10 from "../assets/img10.jpg";
import img7 from "../assets/img7.jpg";
import { AiOutlineHome } from "react-icons/ai";
import { TbBrowserMaximize } from "react-icons/tb";
import { TbAlbum } from "react-icons/tb";
import { FaRegUser } from "react-icons/fa";
import { LiaVideoSolid } from "react-icons/lia";
import { BiAlarm } from "react-icons/bi";
import { LuFiles } from "react-icons/lu";

const Sidebar = () => {
  return (
    <div className="bg-white hidden md:block w-full overflow-y-hidden max-h-[100vh]">
      <div className="flex flex-col items-center justify-center w-[100%] gap-1 mt-7">
        <img className="w-24 rounded-[50%] object-cover" src={img10} alt="" />
        <h1 className="font-bold">Robert Clayrton</h1>
        <p className="opacity-75">robertclayrton05@gmail.com</p>
      </div>
      <ul className="mt-16 flex flex-col gap-4 justify-center ml-8">
        <li className="flex items-center gap-4 font-bold hover:text-blue-600 cursor-pointer">
          <AiOutlineHome style={{ opacity: "0.5" }} />
          Home
        </li>
        <li className="flex items-center gap-4 font-bold text-blue-600 cursor-pointer">
          <TbBrowserMaximize style={{ opacity: "0.5" }} /> Browse
        </li>
        <li className="flex items-center gap-4 font-bold hover:text-blue-600 cursor-pointer">
          <TbAlbum style={{ opacity: "0.5" }} /> Album
        </li>
        <li className="flex items-center gap-4 font-bold hover:text-blue-600 cursor-pointer">
          <FaRegUser style={{ opacity: "0.5" }} /> Artists
        </li>
        <li className="flex items-center gap-4 font-bold hover:text-blue-600 cursor-pointer">
          <LiaVideoSolid style={{ opacity: "0.5" }} /> Videos
        </li>
      </ul>
      <p className="mt-5 opacity-70 ml-7 text-gray-400">MY MUSIC</p>
      <ul className="flex flex-col gap-4 justify-center ml-8 mt-5">
        <li className="flex items-center gap-4 font-bold hover:text-blue-600 cursor-pointer">
          <BiAlarm style={{ opacity: "0.5" }} /> Recently Played
        </li>
        <li className="flex items-center gap-4 font-bold hover:text-blue-600 cursor-pointer">
          <LuFiles style={{ opacity: "0.5" }} /> Local Files
        </li>
      </ul>
      <div className="ml-8 bg-blue-100 mt-32 rounded-[10px] w-44 flex items-center gap-2 px-3 py-3">
        <div className="bg-white w-12 h-14 rounded flex items-center justify-center">
          <img className="h-10 w-6 rounded object-cover" src={img7} alt="" />
        </div>
        <div>
          <p className="font-bold">Iphone X</p>
          <p className="opacity-50">128 Go</p>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
