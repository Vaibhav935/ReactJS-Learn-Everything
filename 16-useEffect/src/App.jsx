import React from 'react'
import { useState } from 'react'
import Component2 from './Component2'

const App = () => {
  const [state, setState] = useState(true)


  return (
    <div>
      {state ? <Component2/> : null}
      <button onClick={()=> setState(prev => !prev)}>Toggle</button>
    </div>
  )
}

export default App
