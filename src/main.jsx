import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { SearchProvider } from './SearchContext.jsx'
import { CartProvider } from './CartContext.jsx'
import { RouterProvider } from 'react-router-dom'
import router from './Router.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SearchProvider>
      <CartProvider>
       
       <RouterProvider router={router}/>
      </CartProvider>
     
    </SearchProvider>
   
  </StrictMode>,
)
