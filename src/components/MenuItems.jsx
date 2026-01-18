

const MenuItems = ({title,items}) => {
  return (
    <div className='w-[80%] mx-[10%] mt-10 font-[Forum]'>
      <div className="w-full justify-center items-center mb-12 flex">
        <svg width="62" height="26" viewBox="0 0 62 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.707107" y="12.6569" width="7" height="7" transform="rotate(-45 0.707107 12.6569)" stroke="#EFE7D2" stroke-opacity="0.15"/>
        <rect x="11.3135" y="12.1569" width="50" height="1" fill="#EFE7D2" fill-opacity="0.15"/>
        </svg>

        <p className="font-normal text-4xl text-[#EFE7D2] px-1">{title}</p>

        <svg width="62" height="26" viewBox="0 0 62 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect y="12.1569" width="50" height="1" fill="#EFE7D2" fill-opacity="0.15"/>
        <rect x="50.7071" y="12.6569" width="7" height="7" transform="rotate(-45 50.7071 12.6569)" stroke="#EFE7D2" stroke-opacity="0.15"/>
        </svg>
      </div>
      {items?.map((item,index)=>{
        return(
        <div key={index} className="w-full h-30 flex justify-between items-center mb-5">
            <img src={item.img} className="w-[30%] h-full border rounded-2xl" />
            <div className="flex flex-col justify-evenly h-full w-[70%] px-2">
                <div className="flex items-center">
                    <p className="text-[16px] md:text-[22px] text-nowrap font-normal text-[#EFE7D2] mx-2">{item.name}</p>
                    <p className="text-[#F5F2EAB2] align-bottom overflow-hidden">..........................................................................................</p>
                    <p className="text-[16px] md:text-[22px] font-normal text-[#EFE7D2] mx-2">${item.price}</p>
                </div>
                <p className="text-[#F5F2EAB2] text-[13px] font-light">{item.description}</p>
            </div>
        </div>
    )
      })}
    </div>
  )
}

export default MenuItems
