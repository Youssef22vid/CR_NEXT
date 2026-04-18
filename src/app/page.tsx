import ProductCard from "./_Components/ProductCard/ProductCard";
import { buildApiUrl } from "src/lib/utils";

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

export default async function Home() {
  const res = await fetch(buildApiUrl('/products'));
  const data = await res.json();
  const ProductList: Product[] = data.data;

  return (
    <>
      <h1 className="text-3xl text-center p-5">Our Products</h1>
      <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-5 mt-10">
        {ProductList && ProductList.map((item: Product) => {
          return <ProductCard key={item._id} product={item} />;
        })}
      </div>
    </>
  );
}
