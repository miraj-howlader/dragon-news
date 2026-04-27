import React from 'react'
import { CgSpinner } from 'react-icons/cg'

const Loading = () => {
  return (
    <div className='flex h-[85vh] items-center justify-center'>
        Global loading
        <span className=' loading loading-dots loading-xl'></span>
    </div>
  )
}

export default Loading