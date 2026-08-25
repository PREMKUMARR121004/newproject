import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

function Product() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);

 useEffect(() => {
  fetch("/data/Users.json")
    .then((response) => response.json())
    .then((data) => {
      const product = data.products.find(
        (product) => product.id === Number(id)
      );

      console.log(product);
      setProduct(product);
    })
    .catch((error) => console.log(error));
}, [id]);

  if (product === null) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="min-h-screen bg-amber-50 p-4 sm:p-6 lg:p-10">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-md p-5 sm:p-8">

        <div className="flex flex-col md:flex-row gap-6 md:gap-10 items-center">

          {/* Image */}
          <div className="w-full md:w-1/2 h-64 sm:h-72 md:h-80 bg-gray-100 rounded-xl flex items-center justify-center">

            <img
              src={product.image}
              alt={product.name}
              className="max-w-full max-h-full object-contain"
            />

          </div>

          {/* Details */}
          <div className="w-full md:w-1/2 text-center md:text-left">

            <p className="text-blue-500 font-semibold">
              {product.catagory}
            </p>

            <h1 className="text-3xl sm:text-4xl font-bold mt-2">
              {product.name}
            </h1>

            <p className="text-xl sm:text-2xl font-bold mt-5">
              ${product.price}
            </p>

            <p className="text-gray-600 mt-5">
              High-quality {product.name} available at ShopEase.
            </p>

            <button className="mt-6 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 w-full sm:w-auto">
              Add to Cart
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Product;