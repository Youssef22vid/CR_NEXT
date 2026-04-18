import ProductCard from "./_Components/ProductCard/ProductCard";

interface product {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}



export default async function Home() {
 const res = await fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=');



const data = await res.json() as { meals: product[] };  
     const ProductList: product[] = data.meals;

  return (
    <>
   

      <h1 className="text-3xl text-center p-5">Products.....</h1>
      <div className="grid lg:grid-cols-6 md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-5 mt-10">
        {ProductList && ProductList.map((item: product) => {
          return <ProductCard key={item.idMeal} product={item} />;
        })}
      </div>
    </>
  );
}
