import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import "./project.css"

const SignUp = () => {
    let [form,setForm] = useState({name:"", email:"",password:""})
  let navigate =useNavigate();
  let handleChange =(e) => setForm({...form,[e.target.name]: e.target.value})
  let handleSubmit =(e) =>{
    e.preventDefault();
    localStorage.setItem("user", JSON.stringify(form));
    alert("Account created Please login");
    navigate("/login");
  }
    return (
    <div className='form-container'>
        <form onSubmit={handleSubmit} className="user-form">
        <input name="name" placeholder="Name" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Create Account</button>
        <p>Already have an account? <span className="link" onClick={() => navigate("/login")}>Login</span></p>
      </form>
    </div>
  )
}

export default SignUp