import React from 'react'
import { FaFacebook, FaGithub, FaLinkedin } from 'react-icons/fa'
import { FaTwitch } from 'react-icons/fa6'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
   <footer  className='bg-gray-800 text-white py-8 px-4 md:px-16 lg:px-24 '>
    <div className='container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8'>
      <div>
        <h3 className='text-xl font-semibold'>E shop</h3>
        <p className='mt-4'> Your one stop for all your needs. Shop with us and experience the best online shopping experience</p>
      </div>
      <div className='flex flex-col md:items-center'>
        <h4 className='text-lg font-semibold'>Quick Link</h4>
        <ul className='mt-4 space-y-2'>
          <li>
            <Link to="/"className='hover:underline'>Home</Link>
          </li>
           <li>
            <Link to="/Shop" className='hover:underline'>Shop</Link>
          </li>
           <li>
            <Link to="/Contact" className='hover:underline'>Contact</Link>
          </li>
           <li>
            <Link to="/About" className='hover:underline'>About</Link>
          </li>

        </ul>
      </div>
      <div>
        <h4 className='text-lg font-semibold'>Follow Us</h4>
        <div className='flex space-x-4 mt-4' >
          <a href="" className="hover:text-gray-400"><FaFacebook/></a>
          <a href="" className="hover:text-gray-400"><FaTwitch/></a>
            <a href="" className="hover:text-gray-400"><FaGithub/></a>
          <a href="" className="hover:text-gray-400"><FaLinkedin/></a>
        </div>
        <form action="" className='flex items-center justify-center mt-8'>

          <input type="email" placeholder='Enter Email'  className='w-full p-2 rounded-lg bg-gray-800 border border-gray-600'/>
          <button className='bg-red-600 text-white px-4 py-2 rounded-r-lg border border-gray-600'>subscribe</button>
        </form>
      </div>
    </div>
   </footer>
  )
}

export default Footer