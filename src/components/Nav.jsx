import  { useSelector } from 'react-redux'

import { Link } from "react-router-dom";

const Nav = () => {
  const cart = useSelector(state => state.cart)
  return (
    <div className="flex flex-col">
      <div className="bg-black  p-5 text-white flex justify-between">
        <h1 className="text-2xl capitalize font-medium">Arun Shop</h1>
        <div className="">
          <form className="w-[400px] rounded-3xl bg-white  px-4 py-2 outline-none flex items-center justify-between">
            <input type="text" className="text-gray-400 outline-none w-full"  placeholder="search for items"/>
            <i class="ri-search-ai-line text-black text-md"></i>
          </form>
        </div>
        <div>
          <Link to="/cart">
          <i class="ri-shopping-bag-4-line text-2xl text-white relative"></i>
          <p className="text-md text-white absolute top-3 right-3">{cart.length}</p>
          </Link>
        </div>
      </div>
      <div className="bg-gray-900 text-white py-2 flex justify-center gap-2">
       <Link to="/">Home</Link>
       <Link to="/shop">Shop</Link>
       <Link to="/contact">Contact</Link>
       <Link to="/cart">Cart</Link>
      </div>
    </div>

  )
}

export default Nav
