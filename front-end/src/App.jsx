import { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css' 
import {BrowserRouter, Routes, Route, Link} from 'react-router-dom'

import SignUp from './SignUp'
import Login from './login'
import Home from './Home'
import AdminRegister from './AdminRegister'
import AdminLogin from './AdminLogin'
import Dashboard from './Dashboard'
import Wishlist from './Wishlist'
import Plans from './Plans'
import Cart from './Cart'
import Addplans from './Addplans'
import ViewOrders from './ViewOrders'

function App() {

  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/register" element={<SignUp/>}></Route> 
        <Route path="/login" element={<Login/>}></Route>
        <Route path="/admin" element={<AdminLogin/>}></Route>
        <Route path="/admin-register" element={<AdminRegister/>}></Route>
        <Route path="/dashboard" element={<Dashboard/>}></Route>
        <Route path="/wishlist" element={<Wishlist/>}></Route>
        <Route path="/plans" element={<Plans/>}></Route>
        <Route path="/cart" element={<Cart/>}></Route>
        <Route path="/addplan" element={<Addplans/>}></Route>
        <Route path="/orders" element={<ViewOrders/>}></Route>



      </Routes>
    </BrowserRouter>
  )
}

export default App
