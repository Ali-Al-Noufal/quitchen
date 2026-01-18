

const ContactSection = ({title,lines,informations,image,reverse}) => {
  return (
    <div className={reverse?"w-full h-[49%] flex flex-row-reverse justify-between":"w-full h-[49%] flex justify-between"}>
      <div className="w-[48%] h-full border border-[#EFE7D226] rounded-3xl flex flex-col justify-between p-[3%]">
           <div className="w-full justify-center items-center  flex">
        <svg width="62" height="26" viewBox="0 0 62 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.707107" y="12.6569" width="7" height="7" transform="rotate(-45 0.707107 12.6569)" stroke="#EFE7D2" stroke-opacity="0.15"/>
        <rect x="11.3135" y="12.1569" width="50" height="1" fill="#EFE7D2" fill-opacity="0.15"/>
        </svg>

        <p className="font-normal text-[15px] text-nowrap text-[#EFE7D2] px-1">{title}</p>

        <svg width="62" height="26" viewBox="0 0 62 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect y="12.1569" width="50" height="1" fill="#EFE7D2" fill-opacity="0.15"/>
        <rect x="50.7071" y="12.6569" width="7" height="7" transform="rotate(-45 50.7071 12.6569)" stroke="#EFE7D2" stroke-opacity="0.15"/>
        </svg>
           </div>
           <div className="w-full h-fit">
            {lines?.map((line,index)=>{
            return(
                <div key={index} className="flex  items-center my-1">
                    <p className="text-[10px] md:text-[13px] text-nowrap  font-normal text-[#F5F2EAB2] mx-2">{line.day}</p>
                    <p className="text-[#F5F2EAB2] align-bottom overflow-hidden">..........................................................................................</p>
                    <p className="text-[8px] md:text-[13px] text-nowrap font-normal text-[#F5F2EAB2] mx-2">{line.houre}</p>
                </div>)
           })}
           {informations?.map((info,index)=>{
            return(
                <div key={index} className="flex justify-between items-center my-3">
                    <p className="text-[10px] md:text-[13px] text-nowrap  font-normal text-[#F5F2EAB2] mx-2">{info?.title}</p>
                    <p className="text-[10px] md:text-[12px] font-normal text-end w-fit md:w-[50%] text-[#F5F2EAB2] mx-2">{info?.detail}</p>
                    {
                        info.icons?<div className=" flex">{info.icons?.map((icon,index)=>{
                return(<p className="text-[12px] font-normal  text-[#F5F2EAB2] mx-2" key={index}>{icon}</p>)
            })}</div>:""
                    }
                </div>
            )
           })}
           </div>
      </div>
      <img src={image} className="w-[48%] h-full border border-[#EFE7D226] rounded-3xl" />
    </div>
  )
}

export default ContactSection
