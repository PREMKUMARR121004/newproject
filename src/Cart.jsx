import React, { useContext } from 'react';
import { CartContext } from './CartContext';
import { Link } from 'react-router-dom';

function Cart() {
  const { cart,setCart } = useContext(CartContext);

  const total = cart.reduce(
    (sum, product) => sum + Number(product.price)*product.quantity,
    0
  );

  function removeCart(id){
   setCart( cart.filter((product)=>product.id !==id

    ))
  }
  function increaseQuantity(id){
    setCart(
        cart.map((product)=>product.id===id?
    {...product,quantity:product.quantity+1}
: product
)
    )


  }
  function decreaseQuantity(id){
    setCart(
        cart.map((product)=>product.id===id?
    {...product,quantity:Math.max(1,product.quantity-1)}
:product
        ))
    
  }

  return (
    
    <div className="min-h-screen bg-gray-100 p-8">
       <Link to={"/"}><button className='font-bold text-black mb-3 '>Exit</button></Link>  
      <h1 className="text-3xl font-bold mb-6">
        Shopping Cart
      </h1>
     

      {cart.length === 0 ? (
        <div className="bg-white rounded-xl p-10 text-center shadow">
          <i className="bi bi-cart text-5xl text-gray-400"></i>
          <p className="text-xl mt-4 text-gray-600">
            Your cart is empty
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Cart Products */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow p-4 flex items-center gap-5"
              >
                <div className="w-28 h-28 bg-gray-100 rounded-lg flex items-center justify-center">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="max-w-full max-h-full object-contain"
                  />
                </div>

                <div className="flex-1">
                  <h2 className="font-semibold text-lg">
                    {product.name}
                  </h2>

                  <p className="text-gray-500 mt-1">
                    {product.catagory}
                  </p>

                  <p className="text-blue-600 font-bold mt-2">
                    ${product.price}
                  </p>
            <div className="flex items-center gap-3 mt-3">
              <button
             onClick={() => decreaseQuantity(product.id)}
                className="w-8 h-8 bg-gray-200 rounded"
                 >
                            -
                  </button>

                 <span className="font-semibold">
                      {product.quantity}
                         </span>

                           <button
                    onClick={() => increaseQuantity(product.id)}
                    className="w-8 h-8 bg-gray-200 rounded"
                             >
                               +
                           </button>
</div>
                </div>
                <button className='text-red-300' onClick={()=>removeCart(product.id)}>
                    Remove
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white rounded-xl shadow p-6 h-fit">
            <h2 className="text-xl font-bold mb-5">
              Order Summary
            </h2>

            <div className="flex justify-between mb-3">
              <span>Items</span>
              <span>{cart.length}</span>
            </div>

            <div className="flex justify-between mb-3">
              <span>Subtotal</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="border-t pt-4 flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
              Checkout
            </button>
          </div>

        </div>
      )}
    </div>
  );
}

export default Cart;