import React, { useContext } from 'react';
import { CartContext } from '../contexts/CartContext';

function Rental_final() {
  const { cartItems, setCartItems } = useContext(CartContext);

  // Dummy placeholders for functions and state for now:
  const removeFromCart = (index) => {
    const updated = [...cartItems];
    updated.splice(index, 1);
    setCartItems(updated);
  };

  const [includedItems, setIncludedItems] = React.useState(cartItems.map(() => true));
  const toggleIncludeInTotal = (index) => {
    const updated = [...includedItems];
    updated[index] = !updated[index];
    setIncludedItems(updated);
  };

  return (
    <div className="container">
        <div className="text-center my-5">
         <h2 className="">✅ Rental Order Submitted!</h2>
        <p className="">Thank you for renting with us. Below is your rental summary.</p>
        <hr className="w-50 mx-auto" />
        </div>

      {cartItems.length === 0 ? (
        <p className="text-center mt-4">Your cart is empty.</p>
      ) : (
        cartItems.map((item, index) => (
          <div key={index} className="card mb-4 shadow-sm">
            <div className="row g-0 align-items-center">
              <div className="col-md-4  d-flex justify-content-center align-items-center">
                <img
                  src={item.imgUrls?.[0] || 'https://via.placeholder.com/300'}
                  className="img-fluid rounded-start p-2"
                  alt={item.nameOfProduct}
                  style={{ maxHeight: '200px', width: '300px' }}
                />
              </div>
              <div className="col-md-8">
                <div className="card-body">
                  <h5 className="card-title">{item.nameOfProduct}</h5>
                  <p className="card-text">{item.description}</p>
                  <p className="card-text"><strong>Category:</strong> {item.category}</p>
                  <p className="card-text"><strong>Rent:</strong> ₹{item.rentPrice} / day</p>
                 
                  
                </div>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default Rental_final;
