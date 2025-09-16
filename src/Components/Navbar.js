import React from 'react'
import {FaShoppingCart} from 'react-icons/fa'
import logo from "./logo.png";
import { NavLink, useNavigation } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Navbar = () => {
  const {cart} = useSelector((state) => state);

  return (
    <div className='w-full bg-gray-800'>
    <nav className="flex justify-between items-center h-20  max-w-6xl mx-auto text-white">
      <div className='ml-5'>
         <NavLink to="/">
       <img src={logo} className='h-14'></img>
      </NavLink>
      </div>
     
  
    <div className="flex h-14 font-medium text-slate-100 items-center space-x-5 mr-5">
     <NavLink to='/'>
     <p>Home</p>
     </NavLink>


     <NavLink to="/Card">
     <div className="relative">
    <FaShoppingCart size={25}></FaShoppingCart>
      {
        cart.length == 0?(<span></span>):(<span className="absolute -top-1 -right-2 bg-green-600 text-xs  w-5 h-5 flex justify-center rounded-full animate-bounce text-white items-center">{cart.length}</span>)
      }
      </div>
  
      </NavLink> 

      </div>
      </nav>
      </div>
  )
}

export default Navbar
