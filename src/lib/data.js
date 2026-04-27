export async function getCategories() {
  const res = await fetch('https://openapi.programming-hero.com/api/news/categories')
  const data = await res.json()
  return data.data
}

export async function getNewsCategoryById(id) {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/category/${id}`)
  const data  = await res.json()
  return data.data
  
}
export async function getNewsDetailsById(id) {
  const res = await fetch(`https://openapi.programming-hero.com/api/news/${id}`)
  const data  = await res.json()
  return data.data[0]
  
}