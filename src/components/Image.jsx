import { memo } from "react"


const Image = ({image,text}) => {
  return (
    <div className="w-full md:w-[48%] h-[97vh] border border-[#000000] rounded-3xl overflow-hidden">
      <img src={image} className="w-full h-full" />
      <p className="absolute bottom-10 left-10 w-50 md:w-100 text-[65px] md:text-[100px] text-[#EFE7D2] font-[Forum] font-thin">{text}</p>
    </div>
  )
}

export default Image
