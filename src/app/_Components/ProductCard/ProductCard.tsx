import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import AddCartBtn from "./AddCartBtn";
import AddToWishlist from "./AddToWishlist";



export default function ProductCard({ item }: { item: { idMeal: string; strMeal: string; strMealThumb: string } }) {
  const { strMeal, strMealThumb, idMeal } = item;

  return (
    <Card className="p-3 relative border bg-gray-300 group dark:bg-gray-800 hover:scale-102 transition-transform duration-300">
      <AddToWishlist id={idMeal}/>

         <Link href={"/products/"+idMeal}>
        <CardHeader>
        <Image
          src={strMealThumb}
          alt={strMeal}
          width={200}
          height={200}
          className="w-full rounded-2xl object-cover"
        />
        </CardHeader>
        <CardContent>
          <CardTitle className="text-main mt-2">{strMeal}</CardTitle>
          <CardTitle className="py-2 dark:text-gray-400">{strMeal.split(' ').slice(0,2).join(' ')}</CardTitle>

          <div className="flex justify-between items-center my-1">
            <span className="dark:text-gray-400">{100}  EGP</span>
            <span className="dark:text-gray-400"><i className="fa-solid fa-star rating-color"></i> {100}</span>
          </div>
        </CardContent>
      </Link>
        <CardFooter>
          <AddCartBtn  id={idMeal}/>
        </CardFooter>
    </Card>
  );
}
