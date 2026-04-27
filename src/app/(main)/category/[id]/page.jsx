import LeftSidebar from '@/components/LeftSidebar'
import NewsCard from '@/components/NewsCard'
import RightSidebar from '@/components/RightSidebar'
import { getCategories, getNewsCategoryById } from '@/lib/data'
import React from 'react'



const NewsCategory = async ({params}) => {
    const {id} = await params
   

    const categories = await getCategories()
    const news = await getNewsCategoryById(id)


  return (
      <div className="grid grid-cols-12 gap-4 container mx-auto my-[60px]">
      <div className="col-span-3 font-bold ">
       <LeftSidebar categories={categories} activeId={id}/>
      </div>
      <div className="col-span-6 ">
        All News
       <div>
          {news.length > 0 ? news.map((n)=>(
          <NewsCard key={n._id} news={n}></NewsCard>
        )):<h1 className='font-bold text-4xl text-center my-7'>No New found!</h1>}
       </div>
      </div>
      <div className="col-span-3">
        <RightSidebar/>
      </div>
    </div>
  )
}

export default NewsCategory