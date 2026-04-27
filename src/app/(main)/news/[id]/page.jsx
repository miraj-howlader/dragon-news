import { getNewsDetailsById } from '@/lib/data'
import { ArrowRight, Bookmark, Share2, Star, View } from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export const generateMetadata = async({params})=>{
  const {id} = await params
  const news  = await getNewsDetailsById(id)

  return {
    title:news.title,
    description:news.details
  }
}

const NewsDetailsPage =async ({params}) => {
  const {id} = await params
  const news = await getNewsDetailsById(id)
  
  return (
   <div className='max-w-4xl mx-auto my-8'>
     <div className='card bg-base-100 shadow-sm'>
          <div className='card-body'>
           <div className='flex justify-between items-center bg-slate-200'>
            <div className='flex gap-1 items-center'>
                <Image src={news.author?.img} width={40} height={40} alt={news.author?.name } className=' rounded-full'/>
                <div>
                    <h2 className='text-xl'>{news.author?.name}</h2>
                    <p className='text-xs'>{news.author?.published_date}</p>
                </div>
            </div>
            <div className='flex items-center justify-between'>
                <Share2/>
                <Bookmark/>
            </div>
           </div>
           <h2 className='card-title'>{news.title}</h2>
         
          <figure>
            <Image src={news.image_url} alt={news.title}  width={300} height={300} className=' w-full'/>
          </figure>
          <p>{news.details}</p>
          </div>
         
         <div className='flex items-center justify-between gap-2'>
            <div className='flex items-center gap-2 px-4'>
                <h2 className='flex items-center gap-2 text-yellow-400'> <Star/> {news.rating.number}</h2>
                <h2 className='flex items-center gap-2'> <View/> {news.total_view}</h2>
            </div>
            <Link href={`/category/${news.category_id}`} className='mr-2 '>
            <button className='btn bg-black text-white font-bold flex gap-2'>
                 <ArrowRight/> See all related posts
            </button>
            </Link>
         </div>
      
      </div>
   </div>
  )
}

export default NewsDetailsPage