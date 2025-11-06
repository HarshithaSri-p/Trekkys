import { useState } from 'react'
import {Link} from "react-router-dom"
import axios from 'axios'

function AdminRegister() {
  const [name, setName] = useState()
  const [email, setEmail] = useState()
  const [password, setPassword] = useState()

  const handleSubmit = (e) => {
    e.preventDefault()
    // FIX 2: Corrected 'local' to 'localhost'
    axios.post('http://localhost:3001/admin-register',{name, email, password})
    .then(result => console.log(result))
    .catch(err => console.log(err))
  }

  return (
    <div className = "d-flex justify-content-center align-items-center bg-secondary vh-100">
      <div className = "bg-white p-3 rounded w-25">
        <h2 className="d-flex justify-content-center p-2">Admin Register</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email">
              <strong>Name</strong>
            </label>
            <input 
              type="text"
              placeholder='Enter Name'
              autoComplete='off'
              // FIX 3: Corrected name attribute for consistency
              name="name" 
              className='form-control rounded-0'
              onChange={(e) => setName(e.target.value)}
             />
          </div>
          <div className="mb-3">
            <label htmlFor="email">
              <strong>Email</strong>
            </label>
            <input 
              type="text"
              placeholder='Enter Email'
              autoComplete='off'
              name="email"
              className='form-control rounded-0'
              onChange={(e) => setEmail(e.target.value)}
             />
          </div>
          <div className="mb-3">
            <label htmlFor="email">
              <strong>Password</strong>
            </label>
            <input 
              type="password"
              placeholder='Enter Password'
              name="password"
              className='form-control rounded-0'
              onChange={(e) => setPassword(e.target.value)}
             />
          </div>
          {/* FIX 1: Moved the button inside the form to trigger onSubmit */}
          <button type="submit" className="btn btn-success w-100 rounded-0 ">
              Register
          </button>
        </form>
        <p>Already have an account? Login here</p>
        <Link to="/admin" className="btn w-100 rounded-0 text-decoration-none btn-primary"> Login </Link>
      </div>
    </div>
  )
}

export default AdminRegister