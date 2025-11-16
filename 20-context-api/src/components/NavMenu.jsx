import React, { useContext } from 'react'
import { ThemeDataContext } from '../context/ThemeContext'

const NavMenu = () => {

    const [theme] = useContext(ThemeDataContext)
    
    
  return (
    <div className='flex gap-5'>
      <h2 className='text-lg font-semibold text-white'>Home</h2>
      <h2 className='text-lg font-semibold text-white'>About</h2>
      <h2 className='text-lg font-semibold text-white'>Contact</h2>
      <h2 className='text-lg font-semibold text-white'>{theme}</h2>

    </div>
  )
}

export default NavMenu
