import Link from 'next/link'
import React from 'react'

const LeftSidebar = ({categories,activeId}) => {
  return (
    <div>
        <h2 className="text-3 text-lg font-bold">All categories</h2>
       <ul className="flex flex-col gap-3 mt-6">
         {categories.news_category.map((categpry) => (
          <li key={categpry.category_id} className={`${activeId===categpry.category_id? "bg-slate-200":""}  p-2 rounded-md font-bold text-center text-xl`}>
            <Link href={`/category/${categpry.category_id}`} className=' block p-2'>{categpry.category_name}</Link>
            </li>
        ))}
       </ul>
    </div>
  )
}

export default LeftSidebar