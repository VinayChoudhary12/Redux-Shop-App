import React, { useEffect } from 'react'
import { NavLink } from 'react-router-dom';
import {useState} from 'react'
import CardItem from '../Components/CardItem';
import { useSelector } from 'react-redux';

const Card = () => {
  const {cart}= useSelector((state)=> state);
  const [totalAmount,setTotalAmount]=useState(0);

  useEffect( () => {
    setTotalAmount(cart.reduce((acc,curr) => acc+curr.price ,0))
  },[cart]);


return(
    <div>
      {
        cart.length > 0?(
          <div className="max-w-[1200px] mx-auto flex flex-col md:flex-row justify-center">
            <div className='w-[100%] md:w-[60%] flex flex-col p-2'>
            {
              cart.map( (index,item)=>{
                return <CardItem  key={item.id} item={item} itemIndex={index}></CardItem>
              })}</div>

     <div  className="w-[100%] md:w-[40%] mt-5  flex flex-col">
       <div className="flex flex-col p-5 gap-5 my-10  h-[150px] w-[300px] justify-between">
         <div className="flex flex-col gap-5">
          <div className="font-semibold text-xl text-green-800">Your Card</div>
          <div className="font-semibold text-5xl text-green-700  -mt-5">Summary</div>
        <p className='text-xl'>
          <span className="text-gray-700 font-semibold text-xl">
          Total items:{cart.length}
          </span></p>
          </div>
          </div>

          <div className='flex flex-col'>
            <p className="text-xl font-bold"><span className="text-gray-700 font-semibold ml-5" >Total Amount:{totalAmount}</span></p>
            <button className="bg-green-700 hover:bg-purple-50 rounded-lg text-white transition duration-300 ease-linear mt-5 border-2 border-green-600 font-bold hover:text-green-700 p-3 text-lg ml-6 ">CheckOut Now</button>
          </div>
      </div>
          </div>
        ):
        (
         <div className='flex flex-col items-center justify-center min-h-[80vh]'>
         <h2 className="text-gray-700 font-semibold text-xl mb-2">Your Card is Empty</h2>
         <NavLink to='/'><button
         className="uppercase bg-green-600 hover:bg-purple-50 rounded-lg text-white transition duration-300 ease-linear mt-5 border-2 border-green-600 font-semibold hover:text-green-700 p-3 px-10 tracking-wider"
         >Shop Now</button></NavLink>
        </div>
        )
      }
      </div>
)
}

export default Card;
