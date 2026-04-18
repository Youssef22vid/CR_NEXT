import React from 'react'
import Image from 'next/image';
import { buildApiUrl } from 'src/lib/utils';

interface Product {
  _id: string;
  title: string;
  imageCover: string;
  price: number;
}

export default async function CategoryProductsPage({ params }: { params: { id: string } }) {

  const { id } = params;
  const res = await fetch(buildApiUrl(`/products?category=${id}`));
  const data = await res.json();
  const products: Product[] = data.data;

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-8 text-emerald-600 text-center text-capitalize">
        Category Products
      </h1>
      
      {products.length === 0 ? (
        <p className="text-center text-gray-500">No products found in this category.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map((product: Product) => (
            <div key={product._id} className="border p-4 rounded-lg shadow-sm bg-white">
              <Image src={product.imageCover} alt={product.title} width={300} height={192} className="w-full h-48 object-contain mb-4" />
              <h3 className="font-bold truncate">{product.title}</h3>
              <p className="text-emerald-600 font-bold">{product.price} EGP</p>
              <button className="w-full bg-emerald-500 text-white py-2 rounded-md mt-4 hover:bg-emerald-600">
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}