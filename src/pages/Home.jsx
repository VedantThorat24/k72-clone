import HomeHeroBottom from "../Components/Home/HomeHeroBottom"
import Video from "../Components/Home/Video"
import HomeHeroTop from "../Components/Home/HomeHeroTop"

const Home = () => {
  return (
    <div>
      <div className=" h-screen w-screen fixed">
        <Video/>
      </div>
      <div className="h-screen p-3 overflow-hidden w-screen relative flex justify-between flex-col">
        <HomeHeroTop/>
        <HomeHeroBottom/>
      </div>
    </div>
  )
}

export default Home