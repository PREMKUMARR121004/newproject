import React, { useContext, useEffect, useState } from 'react';
import { SearchContext } from './SearchContext';
import { CartContext } from './CartContext';
import { Link } from 'react-router-dom';

function Featured() {
  const [products, setProducts] = useState([]);
  const [Catagory, setCatagory] = useState('All');
  const [sort, setSort] = useState('Default');
  const { search } = useContext(SearchContext);
  const { cart, setCart } = useContext(CartContext);

  useEffect(() => {
       fetch("/data/Users.json")
      .then(data => data.json())
      .then(data => setProducts(data.products))
      .catch(err => console.log(err));
  }, []);

  const filteredProduct = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCatagory =
      Catagory === 'All' || product.catagory === Catagory;

    return matchesSearch && matchesCatagory;
  });

  const sortProduct = [...filteredProduct].sort((a, b) => {
    if (sort === 'low') {
      return a.price - b.price;
    }

    if (sort === 'high') {
      return b.price - a.price;
    }

    if (sort === 'name') {
      return a.name.localeCompare(b.name);
    }
  });

  function addToCart(product) {
    const existingProduct = cart.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          ...product,
          quantity: 1
        }
      ]);
    }
  }

  return (
    <>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 p-4">
        
        <select
          value={Catagory}
          onChange={(e) => setCatagory(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 bg-white w-full sm:w-auto"
        >
          <option value="All">All Categories</option>
          <option value="Fashion">Fashion</option>
          <option value="Accessories">Accessories</option>
          <option value="Electronics">Electronics</option>
        </select>

        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 bg-white w-full sm:w-auto"
        >
          <option value="Default">Sort by</option>
          <option value="low">Price: Low → High</option>
          <option value="high">Price: High → Low</option>
          <option value="name">Name: A → Z</option>
        </select>

      </div>

      {/* Products */}
      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5 p-4 bg-amber-50">

        {filteredProduct.length > 0 ? (
          sortProduct.map((product) => (

            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >

              {/* Product Image */}
              <Link to={`/products/${product.id}`}>
                <div className="h-40 sm:h-44 w-full bg-gray-100 flex items-center justify-center">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain"
                  />

                </div>
              </Link>

              {/* Product Details */}
              <div className="p-3">

                <h3 className="font-semibold text-base sm:text-lg">
                  {product.name}
                </h3>

                <p className="text-gray-600 mt-2">
                  ${product.price}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                >
                  Add to Cart
                </button>

              </div>

            </div>

          ))
        ) : (
          <p>No products found</p>
        )}

      </div>
    </>
  );
}

export default Featured;