import { memo } from "react"


const AboutText = ({title,description,image,reverse}) => {
  return (
    <div className={reverse?"w-full h-[40%] flex flex-row-reverse justify-between":"w-full h-[40%] flex justify-between"}>
        <div className="w-[48%] h-full border border-[#EFE7D226] rounded-3xl flex flex-col justify-between p-[3%]">
            <p className="font-normal w-[70%] text-2xl text-[#EFE7D2] px-1">{title}</p>
            <p className="text-[#F5F2EAB2] text-[13px] font-light">{description}</p>
        </div>
      <img src={image} className="w-[48%] h-full border border-[#EFE7D226] rounded-3xl" />
    </div>
  )
}

export default AboutText
