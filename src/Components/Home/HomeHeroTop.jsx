import Video from "./Video"


const HomeHeroTop = () => {
  return (
    <div className="font-[Font2] text-center">
      <div className="text-[9.3vw] uppercase flex justify-center items-center leading-[8.5vw]">The spark for</div>
      <div className="text-[9.3vw] uppercase flex justify-center items-center leading-[8.5vw]">all
        <div className="h-[7.5vw] w-[16vw] rounded-full overflow-hidden">
         <Video/>
        </div>
        things
      </div>
      <div className="text-[9.3vw] uppercase flex justify-center items-center leading-[8.5vw]">creative</div>
    </div>
  )
}

export default HomeHeroTop