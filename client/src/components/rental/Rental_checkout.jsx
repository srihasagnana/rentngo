import React, { useContext, useState, useEffect } from "react";
import { CartContext } from "../contexts/CartContext";
import { RentalObj } from "../contexts/RentalContext";
import { useNavigate } from "react-router-dom";
function Rental_checkout() {
  const { cartItems = [], setCartItems } = useContext(CartContext);
  const { rentalDetails, handleRental } = useContext(RentalObj);
  const [totalRent, setTotalRent] = useState(0);
  const Navigate = useNavigate()
  useEffect(() => {
    calculateTotalRent(cartItems);

    // Fetch rental details if not already set
    if (!rentalDetails) {
      handleRental({ username: "exampleUser", usertype: "renter" }); // Replace with dynamic values
    }
  }, [cartItems, rentalDetails]);

  const calculateTotalRent = (items) => {
    const total = items.reduce((sum, item) => sum + (item.rentPrice || 0), 0);
    setTotalRent(total);
  };

  const handleSubmit = () => {
    if (cartItems.length === 0) {
      alert("No items selected for checkout!");
      return;
    }

    alert("Your rental order has been submitted!");
    Navigate("/rental/rentalfinal")
  
  };

  return (
    <div className="container my-5">
      <h2 className="text-center text-dark mb-5 fw-bold">Rental Checkout</h2>
      <div className="row gy-4 d-flex align-items-stretch">
        {/* User Details Section */}
        <div className="col-md-6">
          <div className="card border-secondary shadow-lg h-100">
            <div className="card-header bg-secondary text-white">
              <h5 className="mb-0">User Details</h5>
            </div>
            <div className="card-body">
              {!rentalDetails ? (
                <p className="text-muted">Loading user details...</p>
              ) : (
                <>
                  <p><strong>Name:</strong> {rentalDetails.username || "Not Provided"}</p>
                  <p><strong>Phone Number:</strong> {rentalDetails.phone || "Not Provided"}</p>
                  <p><strong>Address:</strong></p>
                  <p>
                    {rentalDetails.address?.street}, {rentalDetails.address?.city}, {rentalDetails.address?.state} - {rentalDetails.address?.zipcode}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Rental Cart Summary */}
        <div className="col-md-6">
          <div className="card border-secondary shadow-lg h-100">
            <div className="card-header bg-secondary text-white">
              <h5 className="mb-0">Rental Cart Summary</h5>
            </div>
            <div className="card-body">
              {cartItems.length === 0 ? (
                <p className="text-muted">No items in the cart!</p>
              ) : (
                cartItems.map((item, index) => (
                  <div key={index} className="mb-3">
                    <p className="fw-bold mb-1">{item.nameOfProduct}</p>
                    <p className="mb-0"><strong>Rent:</strong> ₹{item.rentPrice} / day</p>
                  </div>
                ))
              )}
              <hr />
              <h5 className="text-end fw-bold">Total Rent: ₹{totalRent}</h5>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="text-center mt-5">
        <button className="btn btn-primary btn-lg px-5" onClick={handleSubmit}>
          Submit Rental Order
        </button>
      </div>
    </div>
  );
}

export default Rental_checkout;
