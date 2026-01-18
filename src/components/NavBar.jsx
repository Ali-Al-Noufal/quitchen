import { useState } from "react"
import { IoMdMenu } from "react-icons/io"
import { RxCross2 } from "react-icons/rx"
import { Link } from "react-router-dom"


const NavBar = ({logo,items,link,textLink,pages}) => {
    const [show,setShow]=useState(false)
  return (
    <>
    <nav className="font-[Forum] fixed w-[90%] md:w-112.5 h-15 bg-[#0A0B0A] border border-[#EFE7D226] rounded-lg flex justify-between items-center px-2 top-15 left-3 md:left-10 z-999">
        <button className={!show?"border border-[#EFE7D226] rounded-md bg-[#18181880] w-10 h-10 flex justify-center items-center text-2xl text-[#EFE7D2] ":"hidden"}
        onClick={()=>setShow(!show)}><IoMdMenu /></button>
        <button className={show?"border border-[#EFE7D226] rounded-md bg-[#18181880] w-10 h-10 flex justify-center items-center text-2xl text-[#EFE7D2] ":"hidden"}
        onClick={()=>setShow(!show)}><RxCross2 /></button>
        <h1 className="text-[#EFE7D2] text-[30px]">{logo}</h1>
        {items?.map((item,index)=>{
            return(<Link className="hidden md:block text-[#EFE7D2]" key={index} to={item.link}>{item.text}</Link>
            )
        })}
        <button className="hidden md:block border border-[#EFE7D226] rounded-md bg-[#18181880] text-[#EFE7D2] w-30 h-10"><Link to={link}>{textLink}</Link></button>
    </nav>
    <div className={show?"blog font-[Forum] fixed w-[90%] md:w-112.5  py-10 bg-[#0A0B0A] border border-[#EFE7D226] rounded-lg flex flex-col justify-around items-center px-2 top-30 left-3 md:left-10 z-999":"hidden"}>
        <svg width="43" height="26" viewBox="0 0 43 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.707107" y="12.6569" width="7" height="7" transform="rotate(-45 0.707107 12.6569)" stroke="#EFE7D2" stroke-opacity="0.15"/>
<rect x="11.3137" y="12.1569" width="20" height="1" fill="#EFE7D2" fill-opacity="0.15"/>
<rect x="32.0208" y="12.6569" width="7" height="7" transform="rotate(-45 32.0208 12.6569)" stroke="#EFE7D2" stroke-opacity="0.15"/>
</svg>

        {pages?.map((page,index)=>{
            return(<Link className="text-[#EFE7D2] font-[Forum] text-[30px]" key={index} to={page.link} onClick={()=>setShow(!show)}>{page.text}</Link>
            )
        })}
            <svg width="43" height="26" viewBox="0 0 43 26" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.707107" y="12.6569" width="7" height="7" transform="rotate(-45 0.707107 12.6569)" stroke="#EFE7D2" stroke-opacity="0.15"/>
<rect x="11.3137" y="12.1569" width="20" height="1" fill="#EFE7D2" fill-opacity="0.15"/>
<rect x="32.0208" y="12.6569" width="7" height="7" transform="rotate(-45 32.0208 12.6569)" stroke="#EFE7D2" stroke-opacity="0.15"/>
</svg>
    </div>


    </>
  )
}

export default NavBar
