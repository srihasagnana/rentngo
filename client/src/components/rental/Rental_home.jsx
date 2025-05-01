import { useContext, useEffect, useState } from "react";
import { productObj } from "../contexts/ProductsContext";
import { useOutletContext } from "react-router-dom";

function Rental_home() {
  const { handleProductData, productDetails } = useContext(productObj);
  const { searchQuery } = useOutletContext(); // Get search query from parent component

  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    try {
      handleProductData();
    } catch (error) {
      console.error("Error fetching product data:", error);
    }
  }, [handleProductData]);

  useEffect(() => {
    console.log("Product Details with Owner Info:", productDetails);
  }, [productDetails]);

  useEffect(() => {
    if (!searchQuery) {
      setFilteredProducts(productDetails);
      return;
    }
    const filtered = productDetails?.filter((product) =>
      product.nameOfProduct.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    setFilteredProducts(filtered);
  }, [searchQuery, productDetails]);

  async function handleAddToCart(product) {
    console.log("Adding to cart:", product);
    alert(`${product.nameOfProduct} added to cart!`);

    const existingCart = JSON.parse(localStorage.getItem("rentalCart")) || [];
    localStorage.setItem("rentalCart", JSON.stringify([...existingCart, product]));
  }

  return (
    <div className="container py-4">
      <h2 className="text-center mb-4">All Rental Products</h2>
      <div className="row">
        {filteredProducts?.length === 0 ? (
          <p className="text-center">No products available.</p>
        ) : (
          filteredProducts?.map((product, index) => {
            console.log("Product Owner Info:", product.ownerId); // Log inside .map() to access 'product'
            return (
              <div key={index} className="col-md-4 mb-4">
                <div className="card h-100 shadow-sm">
                  {product.imgUrls?.length > 0 && (
                    <img
                      src={product.imgUrls[0]}
                      className="card-img-top p-2"
                      alt={product.nameOfProduct}
                      style={{ height: "400px" }}
                    />
                  )}
                  <div className="card-body">
                    <h5 className="card-title">{product.nameOfProduct}</h5>
                    <p className="card-text">{product.description}</p>
                    <p><strong>Category:</strong> {product.category}</p>
                    <p><strong>Rent:</strong> ₹{product.rentPrice} / day</p>
                    <p><strong>Status:</strong> {product.availability ? "Available" : "Not Available"}</p>
                    {product.ownerId && (
                      <div className="mt-3">
                        <h5><strong>Owner Info:</strong></h5>
                        <p><strong>Name:</strong> {product.ownerId.username}</p>
                        <p><strong>Contact:</strong> {product.ownerId.phone}</p>
                        <p><strong>Email:</strong> {product.ownerId.email}</p>
                      </div>
                    )}
                  </div>
                  <button className="btn btn-dark w-50 mx-auto mb-3" onClick={() => handleAddToCart(product)}>Add to cart</button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Rental_home;
