import React from 'react';
import ProductCard from '../../_Components/ProductCard/ProductCard';
import { buildApiUrl } from 'src/lib/utils';

interface Brand {
  _id: string;
  name: string;
  image: string;
}

async function getBrands(): Promise<Brand[]> {
  const res = await fetch(buildApiUrl('/brands'));
  const data = await res.json();
  return data.data;
}

export default async function BrandsPage() {
  const brands = await getBrands();

  return (
    <section className="py-10">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl my-8 font-bold text-gray-800">Our Brands</h1>
        
        <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-6">
          {brands && brands.map((brand: Brand) => (
            <ProductCard 
              key={brand._id} 
              product={{
                id: brand._id,
                title: brand.name,
                imageCover: brand.image,
                price: 0,
                ratingsAverage: 5,
                category: { name: "Brand" }
              }} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}