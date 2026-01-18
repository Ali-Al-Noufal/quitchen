import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Root from './pages/Root'
import Home from './pages/Home'
import Menu from './pages/Menu'
import About from './pages/About'
import Contact from './pages/Contact'
import Reservation from './pages/Reservation'
const routes=createBrowserRouter([
  {path:"/",
    element:<Root />,
    children:[
      {
        path:"",
        element:<Home />
      },
      {
        path:"menu",
        element:<Menu />
      },
      {
        path:"reservation",
        element:<Reservation />
      },
      {
        path:"about",
        element:<About />
      },
      {
        path:"contact",
        element:<Contact />
      },
    ]
  }
],{
  basename:"/quitchen"
})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes}/>
  </StrictMode>,
)
