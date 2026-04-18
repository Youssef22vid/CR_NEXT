export const dynamic = "force-dynamic";
import Link from 'next/link';
import React from 'react';
import Image from 'next/image';
import { buildApiUrl } from 'src/lib/utils';

interface Category {
  _id: string;
  name: string;
  image: string;
}

export default async function CategoriesPage() {
  const res = await fetch(buildApiUrl('/categories'));
  const data = await res.json();
  const categories: Category[] = data.data;

  return (
    <div className="container mx-auto py-10 px-4">
      <h1 className="text-3xl font-bold mb-8 text-emerald-600 text-center">All Categories</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {categories.map((cat: Category) => (
          <Link 
            href={`/category/${cat._id}`} 
            key={cat._id} 
            className="group block border rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 bg-white cursor-pointer"
          >
            <div className="overflow-hidden h-64">
              <Image 
                src={cat.image} 
                alt={cat.name} 
                width={400}
                height={256}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
              />
            </div>
            <div className="p-4 text-center bg-gray-50 group-hover:bg-emerald-50 transition-colors">
              <h2 className="font-bold text-lg text-gray-700 group-hover:text-emerald-700">{cat.name}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}