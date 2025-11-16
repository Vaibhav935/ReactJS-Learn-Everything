import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [userData, setUserData] = useState([]);
  const [index, setIndex] = useState(2)

  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=8`
    );
    setUserData(response.data);
  };
  console.log(userData);

  let printUserData = <h3 className="text-gray-500 text-lg absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2">Loading...</h3>;

  if (userData.length > 0) {
    printUserData = userData.map((elem, idx) => {
      return (
        <div key={idx}>
          <a href={elem.url} target="_blank">
            <img
              className="h-40 lg:w-70 rounded border-2 object-cover hover:scale-101"
              src={elem.download_url}
              alt="reload again"
            />
            <h2 className="font-semibold text-lg">{elem.author}</h2>
          </a>
        </div>
      );
    });
  }

  useEffect(()=>{
    getData()
  },[index])

  return (
    <div className="bg-black text-white h-screen">
      <div className="flex flex-wrap gap-5 justify-center pt-5 h-[80%]">{printUserData}</div>
      <div className="flex p-10 justify-center gap-10 items-center">
        <div
        onClick={()=>{
          if(index>1){
            setIndex(prev => prev-1)
            setUserData([])
          }
        }} className="px-10 py-3 rounded bg-lime-500 text-black font-semibold text-[18px] cursor-pointer active:scale-95">Prev</div>
        <h1>Page {index}</h1>
        <div
        onClick={()=>{
          setIndex(prev => prev+1)
          setUserData([])
        }} className="px-10 py-3 rounded bg-lime-500 text-black font-semibold text-[18px] cursor-pointer active:scale-95">Next</div>
      </div>
    </div>
  );
};

export default App;
