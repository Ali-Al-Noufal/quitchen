import { CiFacebook } from "react-icons/ci"
import { FaInstagram } from "react-icons/fa"
import { FiTwitter } from "react-icons/fi"
import HomeImages from "../components/HomeImages"



const Home = () => {
    const bgImages={
            src:"/quitchen/images/home1.jpg",
            text:"Sushi Sensation"  
    }
    const images=[
        {
            src:"/quitchen/images/homebg.jpg",
            text:"Menu",
            link:"/menu"
        },
        {
            src:"/quitchen/images/home2.jpg",
            text:"Reservation",
            link:"/reservation"
        },
        {
            src:"/quitchen/images/home3.jpg",
            text:"Our Restaurante",
            link:"/about"
        }
    ]
    const icons=[<FaInstagram />,<CiFacebook />,<FiTwitter />]
  return (
    < >
    <HomeImages bgImages={bgImages} images={images} icons={icons} />
    </>
  )
}

export default Home
