import React, { useContext } from 'react'
import NavMenu from './NavMenu'
import { ThemeDataContext } from '../context/ThemeContext'

const NavBar = () => {
    
    const [theme] = useContext(ThemeDataContext)
    
  return (
    <div className={theme}>
      <h1 className='text-2xl font-bold text-white'>Sheryinsh</h1>
      <NavMenu/>
    </div>
  )
}

export default NavBar
