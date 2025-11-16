import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const NavBar = () => {
  return (
    <div className='flex px-6 py-4 bg-teal-600 items-center justify-between'>
      <Link className='font-bold text-3xl' to='/'>Sheryinsh</Link>
      <div className='flex gap-15 font-semibold text-2xl'>
        <NavLink to='/' style={({ isActive, isPending }) => ({
            color: isActive ? "green" : isPending ? "yellow" : "red",
          })} >Home</NavLink>
        <NavLink to='/about' style={({ isActive, isPending }) => ({
            color: isActive ? "green" : isPending ? "yellow" : "red",
          })} >About</NavLink>
        <NavLink to='/courses' style={({ isActive, isPending }) => ({
            color: isActive ? "green" : isPending ? "yellow" : "red",
          })}>Courses</NavLink>
        <NavLink to='/contact' style={({ isActive, isPending }) => ({
            color: isActive ? "green" : isPending ? "yellow" : "red",
          })} >Contact</NavLink>
      </div>
    </div>
  )
}

export default NavBar
