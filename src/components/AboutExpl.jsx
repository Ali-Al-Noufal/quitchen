import { IoStar } from "react-icons/io5"


const AboutExpl = ({items}) => {
    const stars=()=>{
        let count=[]
         for (let index = 0; index <5; index++) {
            count[index]=<p className="text-white text-[10px] md:text-[13px]"><IoStar /></p>
            
        }
        return count
    }
  return (
    <div className="w-full h-[18%] flex justify-between">
      {items?.map((item,index)=>{
        return(
        <div key={index} className="w-[31%] h-full border border-[#EFE7D226] rounded-3xl flex flex-col justify-between items-center p-[2%]">
            <p className="flex gap-2 ">{stars()}</p>
            <p className="font-normal text-[14px] md:text-xl text-[#EFE7D2] ">{item.title}</p>
            <p className="text-[#F5F2EAB2] text-[13px] text-center font-light w-[60%]">{item.description}</p>
        </div>)
      })}
    </div>
  )
}

export default AboutExpl
