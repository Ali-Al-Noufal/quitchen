import { memo } from "react"

const ReserveForm = ({inputs,inputsgroub}) => {
  return (
    <form className="w-full h-full my-15">
      {inputs?.map((input,index)=>{
        return(
            <input key={index} type={input.type} placeholder={input.placeholder} className="w-full h-13 my-1 px-5 border rounded-2xl border-[#EFE7D226] bg-[#18181880] text-[#EFE7D2]"/>
        )
      })}
      <div className="w-full h-13 my-1 flex justify-between">
        {inputsgroub?.map((input,index)=>{
        return(
            <input key={index} type={input.type} placeholder={input.placeholder} className="w-[32%] h-full px-5 border rounded-2xl border-[#EFE7D226] bg-[#18181880] text-[#EFE7D2]"/>
        )
      })}
      </div>
      <input type="submit" value="RESERVE" className="w-full h-13 my-1 border border-[#EFE7D2] bg-[#EFE7D2] rounded-2xl text-center text-[#0A0B0A] " />
    </form>
  )
}

export default ReserveForm
