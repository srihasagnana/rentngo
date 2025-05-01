import { useContext, useEffect, useState } from "react";
import { productObj } from "../contexts/ProductsContext";
import { ContextObj } from "../contexts/Contexts";
import axios from "axios";

function Owner_Products() {
  const { handleProductData, productDetails } = useContext(productObj);
  const { userDetails } = useContext(ContextObj);
  const [ownerProducts, setOwnerProducts] = useState([]);

  // Fetch product data on component mount
  useEffect(() => {
    handleProductData();
  }, [handleProductData]);

  // Get user from localStorage or context
  const localUser = JSON.parse(localStorage.getItem("loggedInUser"));
  const user = localUser || userDetails;
  const userId = user?.userid || user?._id;
console.log("User ID:", userId); // Debugging


  // Filter products based on logged-in user
  useEffect(() => {
    if (productDetails && userId) {
      console.log("Product Details:", productDetails);  // Debugging
      const filteredProducts = productDetails.filter((product) => {
        const ownerId = typeof product.ownerId === 'object' ? product.ownerId._id : product.ownerId;
        return ownerId === userId;
      });
      console.log("Filtered Products: ", filteredProducts); // ✅ Correct placement
      setOwnerProducts(filteredProducts || []);
    }
  }, [productDetails, userId]);
  
  
  // Function to handle product removal
  const handleRemoveProduct = async (productId) => {
    try {
      const token = localStorage.getItem('token'); // Get token from localStorage

      // Sending delete request to backend
      const response = await axios.delete(
        `http://localhost:6700/owner-api/ownerproduct/${productId}`,
        {
          headers: {
            'Authorization': `Bearer ${token}`, // Attach token for authentication
          }
        }
      );

      if (response.status === 200) {
        // Update the UI optimistically
        setOwnerProducts(prev => prev.filter(p => p._id !== productId));
        alert('Product removed successfully');
      }
    } catch (error) {
      console.error("Remove product error:", error.response?.data || error.message);
      alert(error.response?.data?.message || "Failed to remove product. Please try again.");
    }
  };

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">Your Products</h2>
      <div className="row">
        {ownerProducts.length === 0 ? (
          <p className="text-center">No products available.</p>
        ) : (
          ownerProducts.map((product) => (
            <div key={product._id} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm">
                {product.imgUrls?.length > 0 && (
                  <img
                    src={product.imgUrls[0]}
                    className="card-img-top p-2"
                    alt={product.nameOfProduct}
                    style={{ height: "300px" }}
                  />
                )}
                <div className="card-body">
                  <h5 className="card-title">{product.nameOfProduct}</h5>
                  <p className="card-text">{product.description}</p>
                  <p><strong>Category:</strong> {product.category}</p>
                  <p><strong>Rent:</strong> ₹{product.rentPrice} / day</p>
                  <p><strong>Status:</strong> {product.availability ? "Available" : "Not Available"}</p>
                </div>
                <button 
                  className="btn btn-dark" 
                  onClick={() => handleRemoveProduct(product._id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Owner_Products;
