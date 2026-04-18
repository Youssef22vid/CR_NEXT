import React from 'react';
import ProductCard from '../../_Components/ProductCard/ProductCard';
import { buildApiUrl } from 'src/lib/utils';

interface Product {
  id?: string;
  _id?: string;
  idMeal?: string;
  imageCover?: string;
  image?: string;
  strMealThumb?: string;
  title?: string;
  strMeal?: string;
  description?: string;
  category?: { name?: string };
  price?: number;
  ratingsAverage?: number;
}

export default async function page() {
 
  const res = await fetch(buildApiUrl('/products'));
  const data = await res.json();
  const ProductList: Product[] = data.data; 

  return (
    <div className='container mx-auto py-10'>
      <h1 className='text-3xl font-bold my-8'>Our Products</h1>
      <div className='grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6'>
        {ProductList && ProductList.map((item: Product) => (
        
          <ProductCard key={item._id} product={item} />
        ))}
      </div>
    </div>
  );
}