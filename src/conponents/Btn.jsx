import React from 'react'

const Btn = ({setIndex, setuserData, index}) => {
  return (
    <div className='flex'>
      <button onClick={() => {
          console.log('prev button clicked');
          if (index > 1) {
            setIndex(index - 1)
            setuserData([])
            
          }
        }}
          className='bg-amber-600 text-sm py-1 px-5 cursor-pointer rounded w-20 font-bold  justify-center active:scale-95'>
          Prev
        </button>
        <h1 className='px-4 '>Page {index}</h1>
        <button onClick={() => {
          console.log('Next button clicked');
          if(index<=66){
            setIndex(index + 1)
          setuserData([])
        }}
          }
          className='bg-amber-600 text-sm py-1 px-5 cursor-pointer rounded w-20 font-bold justify-center active:scale-95'>
          Next
        </button>
    </div>
  )
}

export default Btn
