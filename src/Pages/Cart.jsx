import { useDispatch, useSelector } from "react-redux"
import cartImg from '../assets/images/emptycart.png'
import { Link } from "react-router-dom"
import { RemoveItem } from "../redux/cartSlice"
const Cart = () => {
  const cart = useSelector(state => state.cart)
  const dispatch = useDispatch()
  const totalPrice = cart.reduce((total, item) => {
  return total + item.price
}, 0)
  return (
    <div className="p-8 h-screen">
      {cart.length === 0 ? 
      <div>
        <Link to="/">
       <img src={cartImg} alt="" />
        </Link>
      </div>:
      <div className="space-y-4 overflow-auto h-[60vh]">

      {
        cart.map(({name,price,image,id}, index)=>(
          <div key={index} className="flex  items-center justify-between p-7 shadow-xl">
            <div className="flex gap-2 items-center">
            <img src={image} className="w-20 h-20" alt="" />
             <div>
            <h1>{name}</h1>
            <p>Rs {price}</p>
             </div>

            </div>
              <button className="bg-rose-600 text-white rounded-lg font-medium px-5 py-2" onClick={()=>dispatch(RemoveItem(id))}>Remove</button>
        </div>
        ))
        
      }
      </div>
      }
      <div className="flex flex-col items-center shadow-lg rounded bg-gray-100 pb-3 pt-3">
        <h1 className="font-medium text-xl">Total Length: {cart.length}</h1>
        <h3 className="font-medium text-xl">Total Price:{totalPrice}</h3>
      </div>

    </div>
  )
}

export default Cart
