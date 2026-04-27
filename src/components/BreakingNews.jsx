import React from 'react'
import Marquee from 'react-fast-marquee'

const BreakingNews = () => {
  return (
    <div className='flex justify-between gap-4 items-center bg-gray-200 py-4 container mx-auto px-2'>
        <button className='btn bg-pink-600 text-white'>Latest News</button>
        <Marquee pauseOnHover={true}>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui ab quasi porro laudantium. Necessitatibus veritatis blanditiis dolorem, doloremque laboriosam ratione est eum tempora ut suscipit autem quidem optio? Architecto, unde?
        </Marquee>
    </div>
  )
}

export default BreakingNews