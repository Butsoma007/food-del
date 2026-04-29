import React, { useState } from 'react'
import axios from 'axios'

const App = () => {

  const [data, setData] = useState()
  const [loading, setLoading] = useState(false);


  const getData = async () =>{
    try {
      const response = await axios.get("http://localhost:5000/")
      const data = await response.data;
      setData(data);
    } catch (error) {
      console.log("Error fetching data:", error)
    }
  }

  const resClick = () => {
    getData();
  }

  return (
    <>
      <button onClick={resClick}>Display Data</button>
      <p>{data}</p>
    </>
  )
}

export default App
