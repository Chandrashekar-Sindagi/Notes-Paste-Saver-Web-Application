import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (

    <nav className="flex flex-row gap-8 justify-center items-center bg-white/80 shadow-md rounded-2xl px-8 py-4 my-4 mx-auto max-w-2xl">
      <NavLink
        to='/'
        className={({ isActive }) =>
          `text-lg font-semibold px-4 py-2 rounded-xl transition-colors duration-200 ${isActive ? 'bg-blue-600 text-white' : 'text-blue-700 hover:bg-blue-100'}`
        }
      >
        Home
      </NavLink>
      <NavLink
        to='/pastes'
        className={({ isActive }) =>
          `text-lg font-semibold px-4 py-2 rounded-xl transition-colors duration-200 ${isActive ? 'bg-blue-600 text-white' : 'text-blue-700 hover:bg-blue-100'}`
        }
      >
        Pastes
      </NavLink>
    </nav>
  )
}

export default Navbar
