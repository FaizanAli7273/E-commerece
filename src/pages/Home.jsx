import { useEffect } from "react";
import CetagorySection from "../components/CetagorySection";
import InfoSection from "../components/InfoSection";
import { Categories,mockData } from "../data";
import picture from "../picture/heroimage.jpeg";
import { useDispatch, useSelector } from "react-redux";


import { setProduct} from "../Redux/productSlice";
import ProductCard from "../components/ProductCard";
import Shop from "./Shop";

const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.product);
  useEffect(() => {
    dispatch(setProduct(mockData));
  }),[];
  return (
    <div className="bg-white mt-2  px-4 md:px-16 ld:px-24">
      <div className="container mx-auto py-4 flex flex-col md:flex-row space-x-2">
        <div className="  md:w 3/12  ">
          <div className="bg-red-600 text-white text-xs font-bold px-2 py-2.5">
            Shop By Categories
          </div>
          <ul className="space-y-4 bg-gray-100 p-3 border h-91">
            {Categories.map((category, index) => (
              <li key={index} className="flex items-center text-sm font-medium">
                <div className="w-2 h-2 border border-red-500 rounded-full mr-2"></div>
                {category}
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full md:w-9/12 mt-8 md:mt-0 h-96 relative ">
          <img src={picture} alt="" className="h-100.5 w-full rounded-md" />
          <div className="absolute top-20 left-8 text-white ">
            <p
              className="mb-4 font-bold"
            
            >
              Hello !
            </p>
            <h1 className="font-bold">Welcome to Ecommerce Website</h1>
            <p className="font-bold">MILLION + PRODUCTS </p>
            <button className="bg-red-600 px-8 py-1.5 text-white mt-4 hover:bg-red-700 transform transition-transform duration-300 hover:scale-105 rounded-lg ">
              SHOP NOW
            </button>
          </div>
        </div>
      </div>

      <InfoSection />
      <CetagorySection />
      <div className="container mx-auto py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">TOP PRODUCTS</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">
          {products?.products?.slice(0,5).map(((product)=>(
         <ProductCard product={product}/>
          )))}
        </div>
      </div>
      <Shop/>
     
    </div>
  );
};

export default Home;
