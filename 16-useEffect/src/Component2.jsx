import React from "react";
import { useEffect } from "react";
import { useState } from "react";

const Component2 = () => {
  const [count, setCount] = useState(0);

  // 1. on component mounting
  useEffect(() => {
    console.log("Component mounted");
  }, []);

  // 2. on change of dependentie
  useEffect(() => {
    console.log("dependencie value changed",count,"naai value aai ab to ye to chalna hi tha code dekho jake");

    return ()=>{
        console.log(`useEffect return ${Number(count)}   purana component unmount hua ${count} wala`);
    }
  }, [count]);

  // 3. on unmounting of component (see in App.jsx)
  useEffect(() => {
    return () => {
      console.log("component unmounted");
    };
  }, []);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount((prev) => prev + 1)}>inc count</button>
    </div>
  );
};

export default Component2;
