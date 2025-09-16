import React from 'react'
import { useDispatch } from 'react-redux';
import { toast } from 'react-hot-toast';
import { FcDeleteDatabase } from "react-icons/fc";
import {remove ,add} from "../redux/Slices/CartSlice";
import { Toaster }  from 'react-hot-toast';
import { MdDelete } from "react-icons/md";

const CardItem = ({item,itemIndex}) => {
  const dispatch=useDispatch();

  const removeItemFromCard = () =>{
    dispatch(remove(itemIndex));
    toast.success("item is removed");
  }
  return (
    <div className='flex items-center p-2 md:p-5 justify-between  mt-2 mb-2 md:mx-5 '>
      <div className="flex flex-col md:flex-row p-0 md:p-3 gap-5 items-center">
        <div className="w-[30%]">
          <img className="object-cover" src={itemIndex.image}></img>
        </div>
        <div>
        <div className="md:ml-10 self-start space-y-5 w-[100%] md:w-[70%]">
          <h1 className="text-md text-slate-700 font-semibold">{itemIndex.title}</h1>
          <h1 className="text-base text-slate-700 text-sm">{itemIndex.description.split(" ").slice(0,10).join(" ")+"....."}</h1>
        
        <div className="flex items-center justify-between">
          <p className="font-bold text-lg text-green-600">${itemIndex.price}</p>

        <div
        className="text-red-800  bg-red-200 group hover:bg-red-400 transition-transform duration-300 cursor-pointer rounded-full p-3 mr-3"
         onClick={removeItemFromCard}>
        <MdDelete></MdDelete>
       
        </div>
       
 </div>
 </div>
      </div>
    </div>
     

    </div>
  
  )
}

export default CardItem
