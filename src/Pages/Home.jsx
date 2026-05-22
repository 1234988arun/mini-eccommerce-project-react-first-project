import homeimg from '../assets/images/bg0.gif'
import category from '../components/Category'
import {useDispatch} from 'react-redux'
import { AddItem } from '../redux/cartSlice'

const Home = ({cate,updateCategory}) => {
  const dispatch = useDispatch()

  return (
    <div>
        <img src={homeimg} alt="" />
        <div className='flex justify-center py-3 gap-3'>
        {
          category.slice(0,5).map(({name, image},index)=>(
            <div key={index} className='cursor-pointer text-center hover:shadow-xl rounded p-3' onClick={()=>updateCategory(name)}>
               <img src={image} className='w-[150px] rounded-full' alt="" />
              <h1>{name}</h1>
            </div>
          ))
        }

        </div>
        <div className='py-3'>
          <h1 className='text-3xl font-medium text-center'>Trending Products</h1>
          
          <div className='flex flex-wrap justify-center py-3 gap-3'>
              {
                cate.slice(0,7).map(({name,price,image,id},index)=>(
                  <div key={index} className='cursor-pointer text-center hover:shadow-xl rounded space-y-3 p-3'>
                    <img src={image} className='w-[200px]   h-[200px]' alt="" />
                    <h1>{name.slice(0,20)}....</h1>
                    <p>Rs{price}</p>
                    <button className='bg-black cursor-pointer px-6 py-2 text-white space-x-2 rounded-lg' onClick={()=>dispatch(AddItem({name,price,image,id}))}>Add +</button>
                  </div>
                ))
              }

        </div>
             
        </div>
    </div>
  )
}

export default Home
