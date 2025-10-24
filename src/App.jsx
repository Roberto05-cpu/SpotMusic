import { useContext } from "react"
import Display from "./Components/Display"
import Sidebar from "./Components/Sidebar"
import { PlayerContext } from "./Context/Context"

function App() {

  const {audioRef, task} = useContext(PlayerContext)

  return (
    <div className="h-screen flex">
      <div className="h-full w-[18%] overflow-y-hidden max-h-[100vh] hidden lg:flex">
        <Sidebar/>
      </div>
      <div className="h-full lg:w-[82%] w-[100%] bg-blue-50">
        <Display/>
      </div>

      <audio ref={audioRef} src={task.file} preload="auto"></audio>
    </div>
  )
}

export default App
