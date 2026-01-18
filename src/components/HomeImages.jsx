import { memo } from "react"
import { IoArrowForwardCircleOutline } from "react-icons/io5"
import { Link } from "react-router-dom"


const HomeImages = ({bgImages,images,icons}) => {
  return (
    <div className="flex flex-wrap w-screen h-[200vh] md:h-screen bg-[#0A0B0A] justify-between items-center">
      <div className="w-full md:w-[68%] h-[50%] md:h-[98%]  relative">
        <img src={bgImages.src} className="w-full h-full"/>
        <p className="absolute bottom-10 left-10 w-100 text-[65px] md:text-[100px] text-[#EFE7D2]">{bgImages.text}</p>
        <div className="absolute w-40 h-15 px-5 py-2 flex justify-between items-center bg-[#0A0B0A] bottom-0 right-0 border border-[#0A0B0A] rounded-tl-2xl">
            {icons?.map((icon,index)=>{
                return(<p className="text-[#EFE7D2] text-3xl " key={index}>{icon}</p>)
            })}
        </div>
      </div>

      <div className="w-full md:w-[30%] h-[50%] pt-[2%] md:pt-0 md:h-[98%] flex flex-col justify-between items-center">
        {images?.map((image)=>{
            return(<div className="relative w-full h-[32%]">
        <img src={image.src} className="w-full h-full"/>
        <div className="absolute flex justify-center items-center text-[#EFE7D2] bg-[#0A0B0A] bottom-0 right-0 border border-[#0A0B0A] rounded-tl-2xl py-2 px-4 gap-3">
            <Link to={image.link}>{image.text}</Link>
            <p className="text-2xl"><IoArrowForwardCircleOutline /></p>
        </div>
        </div>)
        })}
      </div>
    </div>
  )
}

export default HomeImages
