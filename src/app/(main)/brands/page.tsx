import React from 'react'

import {
  Card,
  CardContent,
} from "@/components/ui/card";

export default async function page() {

const res = await fetch('https://www.themealdb.com/api/json/v1/1/list.php?a=list');
const data= await res.json()
const BrandList:{strArea: string}[] = data.meals;


  return (
    <>
    <h1 className='text-3xl my-5 font-bold'>Brands</h1>

    <div className='grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-5'>
      
    {BrandList.map((item) => (
  <Card key={item.strArea} className="border bg-gray-300 dark:bg-gray-800 hover:bg-emerald-600 transition-colors cursor-pointer">
    <CardContent className="p-6">
       <h3 className="text-center font-bold text-xl">{item.strArea}</h3>
    </CardContent>
  </Card>
))}
      
    </div>
    </>
  )
}
