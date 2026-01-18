import Image from "../components/Image"
import Footer from "../components/Footer"
import ContactSection from "../components/ContactSection"
import { FaInstagram } from "react-icons/fa"
import { CiFacebook } from "react-icons/ci"
import { FiTwitter } from "react-icons/fi"


const Contact = () => {
  const lines=[
    {
      day:"Monday",
      houre:"16:00 - 22:30"
    },
    {
      day:"Tuesday",
      houre:"16:00 - 22:30"
    },
    {
      day:"Wednesday",
      houre:"16:00 - 22:30"
    },
    {
      day:"Thursday",
      houre:"16:00 - 22:30"
    },
    {
      day:"Saturday & Sunday",
      houre:"16:00 - 22:30"
    },
  ]
  const info=[
    {
      title:"Address",
      detail:"23 Greenfield Avenue, Prague 120 00"
    },
    {
      title:"Phone",
      detail:"+49 1234 567890"
    },
    {
      title:"Email",
      detail:"email@example.com"
    },
    {
      title:"Follow",
      icons:[<FaInstagram />,<CiFacebook />,<FiTwitter />]
    }
  ]
   
  return (
    <div className="flex flex-wrap h-[200vh] md:h-screen max-w-screen pt-3 bg-[#0A0B0A] justify-evenly items-start ">
      <Image image="/quitchen/images/contactbackground.jpg" text="Contact" />
      <div className="w-full md:w-[47%]  h-[50%] md:h-full">
        <div className="w-full h-[89%] flex flex-col justify-between">
          <ContactSection title="OPENING HOURES" image="/quitchen/images/contact4.jpg" lines={lines} />
          <ContactSection title="OPENING HOURES" image="/quitchen/images/map.jpg" reverse={true} informations={info} />
        </div>
        <Footer word1="By Pawel Gola" word2="Licensing" word3="Styleguide"/>
      </div>
    </div>
  )
}

export default Contact
