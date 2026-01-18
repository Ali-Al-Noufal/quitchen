import { Outlet } from "react-router-dom"
import NavBar from "../components/NavBar"


const Root = () => {
    const items=[
        {
            link:"/menu",
            text:"Menu"
        },
        {
            link:"/about",
            text:"About"
        }
    ]
        const pages=[
        {
            link:"/",
            text:"Home"
        },
        {
            link:"/menu",
            text:"Menu"
        },
        {
            link:"/reservation",
            text:"Reservation"
        },
        {
            link:"/about",
            text:"About"
        },
        {
            link:"/contact",
            text:"Contact"
        }
    ]
  return (
    <div>
      <NavBar items={items} logo="Qitchen" textLink="Book A Table" link="/reservation" pages={pages}/>
      <Outlet />
    </div>
  )
}

export default Root
