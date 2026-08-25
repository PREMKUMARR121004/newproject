import React, { useContext, useState } from 'react';
import { SearchContext } from './SearchContext';
import { CartContext } from './CartContext';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

function Navbar() {
  const { setSearch } = useContext(SearchContext);
  const { cart } = useContext(CartContext);
  const [searchs, setSearchs] = useState(false);

  function search() {
    setSearchs(!searchs);
  }
  const navigate=useNavigate()

  return (
    <>
      <nav className='flex flex-wrap items-center justify-between  bg-gray-200 rounded-xl px-4 py-3 gap-3'>

        {/* Logo */}
        <div className='flex gap-2 items-center cursor-pointer'>
          <i className='bi bi-shop text-2xl sm:text-3xl'></i>
          <h3 className='font-semibold'>ShopEase</h3>
        </div>

        {/* Navigation */}
        <div className='hidden md:flex'>
          <ul className='flex gap-3 lg:gap-5 items-center font-bold'>
            <li className='hover:text-blue-500 cursor-pointer' onClick={()=>navigate('/')}>Home</li>
            <li className='hover:text-blue-500 cursor-pointer'>Products</li>
            <li className='hover:text-blue-500 cursor-pointer'>Categories</li>
            <li className='hover:text-blue-500 cursor-pointer'>About</li>
            <li className='hover:text-blue-500 cursor-pointer'>Contact</li>
          </ul>
        </div>

        {/* Icons + Search */}
        <div className='flex items-center gap-3'>

          {searchs && (
            <input
              type='text'
              className='w-32 sm:w-44 px-2 py-1 border border-gray-300 rounded-lg'
              onChange={(e) => setSearch(e.target.value)}
            />
          )}

          <i
            className='bi bi-search text-xl hover:text-blue-500 cursor-pointer'
            onClick={search}
          ></i>

          <i className='bi bi-person text-xl hover:text-blue-500 cursor-pointer'></i>

          <Link to="/cart">
            <div className='relative shop'>
              <i className='bi bi-cart text-xl hover:text-blue-500 cursor-pointer'></i>

              {cart.length > 0 && (
                <span className='absolute -top-3 -right-3 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                  {cart.length}
                </span>
              )}
            </div>
          </Link>

        </div>

      </nav>
    </>
  )
}

export default Navbar;