import React from 'react'
import { use } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import {add,remove} from '../redux/Slices/CartSlice';
import { toast } from 'react-hot-toast';
import { Toaster } from 'react-hot-toast';

const Product = ({post}) => {
   const {cart}= useSelector((state) =>state);
   const dispatch= useDispatch();

    function addFromCart(){
       dispatch(add(post));
       toast.success("item is added to card");
    }
    function removeFromCart(){
      dispatch(remove(post));
      toast.error("item is removed from card");

    }
  return (
    <div className='flex flex-col items-center justify-between hover:scale-105 transition-all duration-300 ease-in-out bg-white shadow-2xl rounded-lg p-4 mt-10 ml-5 hover:shadow-pink-400'>
      <div>
        <p className='font-semibold text-lg text-gray-700 text-left truncate w-40 mt-1'>{post.title}</p>
      </div>
      <div>
        <p className='w-40 text-gray-400 font-normal text-[10px] text-left'>{post.description.split(" ").slice(0,10).join(" ")+"....."}</p>
      </div> 
      <div className='h-[170px]'>
        <img src={post.image} className='h-full w-full'></img>        
      </div>
      <div className='flex justify-between gap-12 w-full mt-5'>
        <div>
      <p className='text-green-600 font-semibold'>${post.price}</p>
      </div>
      <div>
    <button className='text-gray-700 border-2 border-gray-700 rounded-full px-3 py-1 text-[12px] hover:bg-gray-700 hover:text-white transition-all'>
      {
        cart.some( (p)=> p.id==post.id)?(<button onClick={removeFromCart}>Remove Item</button>):(<button onClick={addFromCart}>Add to Card</button>)
      }
    </button>
    </div>
      </div>
     
    </div>
  )
}

export default Product;
