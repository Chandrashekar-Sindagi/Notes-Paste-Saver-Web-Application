import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import Paste from './components/Paste'
import Navbar from './components/Navbar'
import ViewPaste from './components/ViewPaste'

const router=createBrowserRouter(
  [
    {
      path:"/",
      element:
      <div>
       <Navbar/>
       <Home/>
      </div>
    },
    {
      path:"/pastes",
      element:
      <div>
        <Navbar/>
         <Paste/>
      </div>
    },
     {
      path:"/pastes/:id",
      element:
      <div>
       <Navbar/>
       <ViewPaste/>
      </div>
    },
  ]
)


function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100">
      <RouterProvider router={router} />
    </div>
  )
}

export default App
