import { memo } from "react"
import Footer from "../components/Footer"
import Image from "../components/Image"
import ReserveForm from "../components/ReserveForm"


const Reservation = () => {
    const inputs=[
        {
            type:"text",
            placeholder:"Name"
        },
        {
            type:"number",
            placeholder:"Phone Number"
        },
        {
            type:"email",
            placeholder:"Email"
        },
    ]
    const inputsgroub=[
        {
            type:"text",
            placeholder:"Guests"
        },
        {
            type:"number",
            placeholder:"Date"
        },
        {
            type:"email",
            placeholder:"Time"
        },
    ]
  return (
    <div className="flex flex-wrap h-[200vh] md:h-screen max-w-screen pt-3 bg-[#0A0B0A] justify-evenly items-start ">
      <Image image="/quitchen/images/reservation.jpg" text="Book A Table"/>
      <div className="w-full md:w-[47%]  h-[50%] md:h-full">
        <div className="w-full   border border-[#EFE7D226] rounded-3xl px-[10%]">
           <div className="w-full justify-center items-center mt-8 flex">
        <svg width="62" height="26" viewBox="0 0 62 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="0.707107" y="12.6569" width="7" height="7" transform="rotate(-45 0.707107 12.6569)" stroke="#EFE7D2" stroke-opacity="0.15"/>
        <rect x="11.3135" y="12.1569" width="50" height="1" fill="#EFE7D2" fill-opacity="0.15"/>
        </svg>

        <p className="font-normal text-4xl text-[#EFE7D2] px-1">RESERVATION</p>

        <svg width="62" height="26" viewBox="0 0 62 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect y="12.1569" width="50" height="1" fill="#EFE7D2" fill-opacity="0.15"/>
        <rect x="50.7071" y="12.6569" width="7" height="7" transform="rotate(-45 50.7071 12.6569)" stroke="#EFE7D2" stroke-opacity="0.15"/>
        </svg>
           </div>
           <p className="text-center text-[#EFE7D2] my-5 ">Secure your spot at Qitchen, where exceptional sushi and a remarkable dining experience await.</p>
           <ReserveForm inputs={inputs} inputsgroub={inputsgroub}/>
        </div>
        <Footer word1="By Pawel Gola" word2="Licensing" word3="Styleguide"/>
      </div>
    </div>
  )
}

export default Reservation
