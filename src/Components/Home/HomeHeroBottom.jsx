import { Link } from "react-router-dom"


const HomeHeroBottom = () => {
  return ( 
    <div className="flex justify-center items-center gap-4 font-[Font2]">
      
      <Link className="text-[7vw] hover:text-[#d3fd50] leading-[7vw] uppercase border-3 rounded-full  px-10" to='/Projects' >Projects</Link>
      <Link className="text-[7vw] hover:text-[#d3fd50] leading-[7vw] uppercase border-3 rounded-full  px-10" to='/Agence'>Agence</Link>
    </div>
  )
}

export default HomeHeroBottom