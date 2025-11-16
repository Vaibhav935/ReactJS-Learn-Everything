import React from 'react'
import Cards from './components/Cards'

const App = () => {
  return (
    <div className='cards'>
      <Cards user="Vaibhav" age={21} img="https://images.unsplash.com/photo-1761979195778-6199039c2388?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687" />
      <Cards user="Aditi" age={24} img="https://images.unsplash.com/photo-1761746556158-760c0978e0b3?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=688" />
      <Cards user="Sarthak" age={27} img="https://images.unsplash.com/photo-1687274399013-e1310c301994?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=749" />
      <Cards/>
      <Cards/>
      <Cards/>
    </div>
  )
}

export default App
