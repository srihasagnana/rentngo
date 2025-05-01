import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Rental_checkout from './Rental_checkout'
import {CartContext} from '../contexts/CartContext'
import { ContextObj } from '../contexts/Contexts';
function Rental_Cart() {
  const {cartItems,setCartItems} = useContext(CartContext)
  const {userDetails}= useContext(ContextObj)
  const Navigate = useNavigate();
  const [includedItems, setIncludedItems] = useState([]);
  console.log(userDetails)
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("rentalCart")) || [];
    setCartItems(storedCart);
    setIncludedItems(new Array(storedCart.length).fill(false)); // Initialize inclusion state
  }, []);

const handleRentNow = () => {
  const selectedItems = cartItems.filter((_, index) => includedItems[index]);
  setCartItems(selectedItems); // Save selected items in context
  Navigate("/rental/rentalcheckout");
};

  const removeFromCart = (indexToRemove) => {
    const updatedCart = cartItems.filter((_, index) => index !== indexToRemove);
    const updatedIncluded = includedItems.filter((_, index) => index !== indexToRemove);

    setCartItems(updatedCart);
    setIncludedItems(updatedIncluded);
    localStorage.setItem("rentalCart", JSON.stringify(updatedCart));
  };

  const toggleIncludeInTotal = (index) => {
    const updatedIncludedItems = [...includedItems];
    updatedIncludedItems[index] = !updatedIncludedItems[index]; // Toggle button state
    setIncludedItems(updatedIncludedItems);
  };

  const calculateTotal = () => {
    return cartItems.reduce((total, item, index) => {
      return includedItems[index] ? total + item.rentPrice : total;
    }, 0);
  };

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Your Rental Cart</h2>
      <div className="row">
        {cartItems.length === 0 ? (
          <p className="text-center">Your cart is empty.</p>
        ) : (
          cartItems.map((item, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                {item.imgUrls?.length > 0 && (
                  <img
                    src={item.imgUrls[0]}
                    className="card-img-top p-2"
                    alt={item.nameOfProduct}
                    style={{ height: "400px" }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{item.nameOfProduct}</h5>
                  <p className="card-text">{item.description}</p>
                  <p><strong>Category:</strong> {item.category}</p>
                  <p><strong>Rent:</strong> ₹{item.rentPrice} / day</p>
                  <p><strong>Status:</strong> {item.availability ? "Available" : "Not Available"}</p>
                
                </div>
                <div className="d-flex justify-content-around mb-4">
                  <button
                    className="btn btn-dark"
                    onClick={() => removeFromCart(index)}
                  >
                    Remove
                  </button>
                  <button
                    className={`btn btn-${includedItems[index] ? "dark" : "secondary"}`}
                    onClick={() => toggleIncludeInTotal(index)}
                  >
                    {includedItems[index] ? "Remove from Total" : "Include in Total"}
                  </button>
                </div>

              </div>
            </div>
          ))
        )}
      </div>
      <div className="text-center mt-4">
        <h4>Total Rent: ₹{calculateTotal()}</h4>
      </div>
      <div className='text-center'>
        <button className='btn btn-dark mt-3 p-2'  onClick={handleRentNow} >Rent Now</button>
      </div>

    </div>
  );
}

export default Rental_Cart;
