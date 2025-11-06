import { useState } from 'react' 
import {Link} from "react-router-dom" 
function Home() { 
  return( 
    <div className="d-flex justify-content-between align-items-center p-3 border-bottom"> 
    {/* Header on the left */} 
      <h3 className="mb-0"> Travel Booking website</h3> 
      {/* Container for the links on the right, using 'gap-2' for spacing */} 
      <div className="d-flex align-items-center gap-2"> 
        <Link to="/about" className="text-dark fw-medium align-self-center text-decoration-none"> About </Link> 
        <Link to="/register" className="btn rounded-1 text-decoration-none btn-dark"> Register </Link> 
        <Link to="/login" className="btn rounded-1 text-decoration-none btn-warning"> Login </Link> 
      </div> 
    </div> 
  ) 
} 
export default Home