import React, { useState } from 'react'

const App = () => {
  const [color, setColor] = useState('#574964')

  return (
   <div className = "w-full h-screen duration-200" style={{backgroundColor: color}}>
    <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
      <div className='flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl'>
          <button 
          onClick={() => setColor('#6594B1')}
          className='outline-none px-4 py-1 rounded-full shadow-lg text-black'
            style={{backgroundColor:'#8CA9FF'}}>
          BlUEY
          </button>
          <button
            onClick={() => setColor('#DDAED3')}
           className='outline-none px-4 py-1 rounded-full shadow-lg text-black'
            style={{backgroundColor: '#F5AFAF'}}>
          PINKY
          </button>
      </div>
    </div>

   </div>
  )
}

export default App