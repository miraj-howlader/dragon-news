import Link from 'next/link'
import React from 'react'

const NotFound = () => {
  return (
    <div className='h-[80vh] flex justify-center items-center flex-col'>
        <h1 className='font-bold text-4xl text-red-500'>This page is not found!😒😒</h1>
        
        <Link href={'/'}>
        <button className='bg-purple-400 p-2 mt-4 text-white font-bold rounded-md cursor-pointer'>Back to home</button>
        </Link>
    </div>
  )
}

export default NotFound