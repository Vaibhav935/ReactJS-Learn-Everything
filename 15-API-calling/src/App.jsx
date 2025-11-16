import axios from 'axios'

const App = () => {

  const dataUsingAsyncAwaitFetch = async ()=>{
    console.log("Calling data");
    const response = await fetch('https://jsonplaceholder.typicode.com/todos/10')
    const data = await response.json()
    console.log(data)
  }

  const dataUsingAxios = async ()=>{
    console.log("data using axios");
    const response = await axios.get('https://jsonplaceholder.typicode.com/todos/10')
    console.log(response.data)
  }
  return (
    <div>
      <button onClick={dataUsingAxios}>Get Data</button>
    </div>
  )
}

export default App
