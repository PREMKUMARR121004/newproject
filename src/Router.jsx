import App from "./App";
import Cart from "./Cart";
import Product from "./Product";

import { createBrowserRouter,RouterProvider } from 'react-router-dom'
const router=createBrowserRouter([
  {
    path:"/",
    element:<App/>

  },{
    path:"/cart",
    element:<Cart/>
  },
  {
    path:"/products/:id",
    element:<Product/>
  }

]

)
export default router