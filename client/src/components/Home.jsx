import React from 'react'
import { Link } from 'react-router-dom';

import DashboardCardLogo from './Images/dashboard-card-image.jpeg'
function Dashboard() {
  
  
  return (
    <div>
     {/* Welcome Section */}
     <div className="text-center mb-5">
        <h1 className="display-4 mt-4 ">Welcome to Our Rental Platform!</h1>
        <p className="lead">
          Whether you're an owner or a renter, we've got everything you need to make renting simple and hassle-free.
        </p>
      </div>
      <div className='card'>
        <img src={DashboardCardLogo} alt="" style={{height:"500px",filter: 'brightness(50%)',objectFit: 'cover'  }}/>
        <h1 className='text-white  '
        style={{position:"absolute",
                left:"400px",
                top:"200px",
                fontSize:"4rem"}}>
          Everything you need, on your terms :)</h1>
      </div>

      </div>
     
    
  )
}

export default Dashboard