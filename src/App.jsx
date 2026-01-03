import React, { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import Card from './conponents/card'
import Btn from './conponents/Btn'
import { LoaderCircle } from 'lucide-react';

const App = () => {

  const [index, setIndex] = useState(1)
  const [userData, setuserData] = useState([])
  const getData = async () => {
    const response = await axios.get(`https://picsum.photos/v2/list?page=${index}&limit=15`)
    setuserData(response.data)
  }
  
  useEffect(function () {
    getData()
  }, [index])

  let printUserData = <div>
    <div><div className='font-bold text-xl absolute top-1/2  left-1/2 animate-spin -translate-x-1/2 -translate-y-1/2'><LoaderCircle size={40} /></div>
    {/* <h3 className='font-bold text-xl absolute  left-1/2 -translate-x-1/2 -translate-y-1/2 '>Loading... </h3> */}
    </div>
    
  </div>
  if (userData.length > 0) {
    printUserData = userData.map(function (elem, idx) {

      return <div key={idx} className='hover:scale-105   transition-all  text-center bg-white hover:drop-shadow-[0_0_15px_rgba(168,200,600,0.8)] overflow-hidden text-black rounded-xl'>
        <Card elem={elem} />
      </div>

    })
  }
  return (
    <div className=' bg-black min-h-screen text-white flex flex-col items-center px-5 py-4'>


      <div className='flex-wrap flex  p-flex   justify-center  max-w-7xl2 gap-10'>
        {printUserData}
      </div>
      <div className='flex justify-center  mt-5'>
        <div >
          <Btn index={index} setIndex={setIndex} setuserData={setuserData} />
        </div>
      </div>
    </div>
  )
}

export default App  
