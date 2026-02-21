import React, { useContext, useState } from 'react'
import AuthContext from '../Project Context-Folder/AuthContext'
import { useNavigate } from 'react-router-dom'
import "./project.css"

const Login = () => {
    const {login} =useContext(AuthContext)
    let[state,setState] =useState({email: "", password:""})
    let navigate =useNavigate()

    let handleChange = (e) => setState({...state,[e.target.name]: e.target.value})
    let handleSubmit = (e) =>{
        e.preventDefault();
        if(state.email  && state.password){
            login();
            navigate("/");
        }
    }
  return (
    <div className='form-container'>
         <h2>Login</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <input type="email" name="email" placeholder="Email" onChange={handleChange} required />
        <input type="password" name="password" placeholder="Password" onChange={handleChange} required />
        <button type="submit">Login</button>
        <p>Don't have an account? <span className="link" onClick={() => navigate("/signup")}>Sign up</span></p>
      </form>
    </div>
  )
}

export default Login