import React from 'react'
import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import Image from "next/image";
interface Category {
  idCategory: string;
  strCategory: string;
  strCategoryThumb: string;
}
export default async function page() {

const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
const data = await res.json();
const CategoryList: { idCategory: string, strCategory: string, strCategoryThumb: string }[] = data.categories;

  return (
    <>
    <h1 className='text-3xl my-5 font-bold'>Categories</h1>

    <div className='grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-5'>
      
{CategoryList.map((item) => (
          <Card key={item.idCategory} className="border bg-gray-300 dark:bg-gray-800">
            <CardHeader>
              <Image
                src={item.strCategoryThumb}
                alt={item.strCategory}
                width={150}
                height={150}
                className="w-full rounded-2xl object-cover h-48"
              />
            </CardHeader>
            <CardContent>
              <h3 className="text-center font-bold pb-4">{item.strCategory}</h3>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
      
     
 