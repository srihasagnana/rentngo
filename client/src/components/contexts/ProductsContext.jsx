import axios from "axios"
import { createContext, useState } from "react"
export const productObj=createContext()

function ProductsContext({children}) {
  let [productDetails,setProductDetails]=useState(null)
  async function handleProductData() {
    try {
      const response = await axios.get("http://localhost:6700/owner-api/rentals");
      console.log("Fetched Products:", response.data.payload);  // Debugging
      setProductDetails(response.data.payload);  // Update the context state
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  }
  
  return (  
    <div>
      <productObj.Provider value={{handleProductData,productDetails,setProductDetails}}>
        {children}
      </productObj.Provider>
    </div>
  )
}

export default ProductsContext