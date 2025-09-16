import { useEffect } from 'react'
import {useState} from 'react';
import Spinner from '../Components/Spinner';
import Product from '../Components/Product';



const Home = () => {
  const API_URL="https://fakestoreapi.com/products";
  const [loading,setLoading] =useState(false);
  const [posts,setPosts] =useState([]);

 async function fetchProductCard(){
 try{
     setLoading(true);
     const res= await fetch(API_URL);
     const data= await res.json();
     console.log(data);
     setPosts(data);
  }
   catch(error){
      console.log("bhaiya error aa gaya");
      setPosts([]);
    }

    setLoading(false);
  }

  useEffect( () => {
    console.log("useEffect called");
    fetchProductCard();
  },[]);


return(
    <div>
        {
        loading?<Spinner/>:
        posts.length>0?(
        <div className="grid grid-cols-4 xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-6xl p-2 mx-auto space-y-10 space-x-5 min-h-[80vh]">{
         posts.map((post)=>(
          <Product key={post.id} post={post}></Product>
         ))
          }
        </div>)
        :<div className="flex justify-center items-center"><p>No Data Found</p></div>
      }
     
    </div>
  );
}

export default Home;
