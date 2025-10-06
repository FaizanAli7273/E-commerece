import React, { useState } from "react";
import { FaAngleDown, FaAngleUp } from "react-icons/fa";
import { useSelector } from "react-redux";

const Checkout = () => {
  const [billingToggle, setBilingToggle] = useState(true);
  const [shippingToggle, setShippingToogle] = useState(true);
  const cart= useSelector(state=>state.cart)
  return (
    <div className="container mx-auto py-8 min-h-96 px-4 md:px-16 lg:px-24">
      <h3 className="text-2xl font-semibold mb-4">CHECKOUT</h3>
      <div className="flex flex-col md:flex-row justify-between space-x-10 mt-8">
        <div className="md:w-2/3">
          <div className="border p-2 mb-6">
            <div
              className="flex items-center justify-between "
              onClick={() => setBilingToggle(!billingToggle)}
            >
              <h3 className="text-lg font-semibold mb-2">
                Billing Information{" "}
              </h3>
              {billingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            <div className={`space-y-4 ${billingToggle ? "" : "hidden"}`}>
              <div>
                <div>
                  <label className="block text-gray-700" htmlFor="">
                    Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your Name"
                    className="w-full px-3 py-2 border"
                  />
                </div>
              </div>
              <div>
                <div>
                  <label className="block text-gray-700" htmlFor="">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="Enter Your Email"
                    className="w-full px-3 py-2 border"
                  />
                </div>
              </div>
              <div>
                <div>
                  <label className="block text-gray-700" htmlFor="">
                    Phone number
                  </label>
                  <input
                    type="text"
                    placeholder="Enter phone no"
                    className="w-full px-3 py-2 border"
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="border p-2 mb-6">
            <div
              className="flex items-center justify-between "
              onClick={() => setShippingToogle(!shippingToggle)}
            >
              <h3 className="text-lg font-semibold mb-2">
                Shipping Information{" "}
              </h3>
              {shippingToggle ? <FaAngleUp /> : <FaAngleDown />}
            </div>
            <div className={`space-y-4 ${shippingToggle ? "" : "hidden"}`}>
              <div>
                <div>
                  <label className="block text-gray-700" htmlFor="">
                    Address
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter Address"
                    className="w-full px-3 py-2 border"
                  />
                </div>
              </div>
              <div>
                <div>
                  <label className="block text-gray-700" htmlFor="">
                    City
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="Enter City"
                    className="w-full px-3 py-2 border"
                  />
                </div>
              </div>
              <div>
                <div>
                  <label className="block text-gray-700" htmlFor="">
                    Zip Code
                  </label>
                  <input
                    type="text"
                    name="number"
                    placeholder="Enter Zip Code"
                    className="w-full px-3 py-2 border"
                  />
                </div>
              </div>
            </div>
          </div>
          
        </div>

        <div className="md:w-1/3 bg-white p-6 rounded-lg shadow-md border">
        
        <h3  className="text-lg font-semibold mb-4">
            Order Summary
        </h3>
        <div className="space-y-4">
        {cart.product.map(product=>(
            <div key={product.id} className="flex justify-between">
                <div  className="flex items-center">
                   <img src={product.image} alt="" className="w-16 h-16 object-contain rounded" />
                    <div  className="ml-4">
                        <h4 className="text-md font-semibold">{product.name}</h4>
                        <p  className="text-gray-600">${product.price} x {product.quantity}</p>
                    </div>
                </div>
            </div>
        ))}
        </div>

        <div className="mt-4 border-t pt-4">
            <div  className="flex justify-between">
                <span className="font-semibold">Total Price</span>
             ${cart.totalPrice.toFixed(2)}
            </div>
        </div>
        <div>
            <button className="w-full bg-red-600 text-white py-2 mt-6 hover:bg-red-800">
                place order
            </button>
        </div>
        
        
        
        </div>
      </div>
    </div>
  );
};

export default Checkout;
