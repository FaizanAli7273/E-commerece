import React, { useState } from 'react'
import { FaSearch, FaShoppingCart, FaUser } from 'react-icons/fa'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import Modal from './Modal'
import Login from './Login'
import Register from './Register'

export default function Navbar() { 
   const products=useSelector(state=>state.cart.product)
   const [isModelOpen,setIsModelOpen]=useState(false)
   const [isLogin,setIsLogin]=useState(true) 
   const opensignup  = ()=>{
    setIsLogin(false)
    setIsModelOpen(true)
   }
    const openlogin  = ()=>{
    setIsLogin(true)
    setIsModelOpen(true)
   }
  return (
    <nav className=' shadow-md'>
        <div className='container mx-auto px-4 md:px-16 ld:px-24 py-4 flex justify-between items-center'> 
            <div className='text-lg font-bold'>
              <Link to="/"> E Shop</Link>
            </div>
            <div className='relative flex-1 mx-4'>
                <form >
                    <input type="text" placeholder='Search something' className='w-full border py-2 px-4 rounded-2xl' />
                 <FaSearch className='absolute top-3 right-3 text-red-500'></FaSearch>
                </form>
            </div>
            <div className='flex item-center space-x-4'>
                <Link to="/Cart" className='relative'>

                <FaShoppingCart/>
                {products.length>0 &&(
                  <span className='absolute top-0 text-xs w-3 left-3 bg-red-600 rounded-full flex justify-center item-center text-white'>
                    {products.length}
                  </span>
                 )}
                </Link>
                <button className='hidden md:block' onClick={()=>setIsModelOpen(true)}>
                    Login | Register
                </button>
                <button className='block md:hidden'>
                    <FaUser/>
                </button>
            </div>
        </div>
        <div className='flex  justify-center gap-5 text-sm font-bold '>
            <Link to="/" className='hover:underline'>
            Home
            </Link>
              <Link to="/Shop" className='hover:underline'>
            Shop
            </Link>
            
        </div>
      <Modal isModelOpen={isModelOpen} setIsModelOpen={setIsModelOpen}>
        {isLogin ? <Login opensignup={opensignup}/> :<Register openlogin={openlogin}/>}

      </Modal>
    </nav>
  )
}
