import React from 'react'
import { useNavigate } from 'react-router-dom'

const UseNavigation = () => {

    const navigation = useNavigate()

  return (
    <div className='flex '>
      <div onClick={()=>{
        navigation(-1)
      }} className='px-5 py-2 rounded font-semibold bg-teal-800 max-w-max m-5 cursor-pointer active:scale-95'>Previous</div>
      <div onClick={()=>{
        navigation(+1)
      }} className='px-5 py-2 rounded font-semibold bg-teal-800 max-w-max m-5 cursor-pointer active:scale-95'>Next</div>
    </div>
  )
}

export default UseNavigation
