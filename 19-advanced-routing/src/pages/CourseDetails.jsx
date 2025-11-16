import React from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const CourseDetails = () => {

    const navigate = useNavigate()

    // This is called dynamic Routing   
    const param = useParams()


  return (
    <div>
        <div onClick={()=>{
            navigate('/courses')
        }} className='px-5 py-2 rounded font-semibold bg-teal-800 max-w-max m-5 cursor-pointer active:scale-95'>Back to Courses Page</div>
      <h1 id="page">{param.id} Course Details</h1>
    </div>
  )
}

export default CourseDetails
