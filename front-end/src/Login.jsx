import { useState } from 'react'
import {Link,useNavigate} from "react-router-dom"
import axios from 'axios' // 💡 FIX 1: Add axios import

function Login() {
  const [email, setEmail] = useState()
  const [password, setPassword] = useState()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    axios.post('http://localhost:3001/login',{email, password})
    .then(result => {
      console.log(result)
      if(result.data === "Success"){
        navigate('/plans')
      }
    })
    .catch(err => console.log(err))
  }

  return(
  
    <div className = "d-flex justify-content-center align-items-center bg-secondary vh-100">
      <div className = "bg-white p-3 rounded w-25">
        <h2 className="d-flex justify-content-center p-2">Login</h2>
        <form onSubmit={handleSubmit}>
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
              type="password" // 💡 FIX 3: Changed type to 'password'
              placeholder='Enter Password'
              name="password"
              className='form-control rounded-0'
              onChange={(e) => setPassword(e.target.value)}
             />
          </div>
          {/* 💡 FIX 2: Moved the button inside the form */}
          <button type="submit" className="btn btn-success w-100 rounded-0 ">
              Login
          </button>
        </form>
        <p>If you dont have a new one? Register here</p>
        <Link to="/register" className="btn w-100 rounded-0 text-decoration-none btn-primary"> Register </Link>
        <Link to="/" className="d-flex justify-content-center p-2"> Go to Home</Link>
      </div>
    </div>
  )
}

export default Login