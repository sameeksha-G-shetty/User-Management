import React, { useContext, useState } from 'react'
import UserContext from '../Project Context-Folder/UserContext';
import { useNavigate } from 'react-router-dom';
import "./project.css"

const AddUser = () => {
const [form, setForm]=useState({name: "", email:""});
const {state, setState}= useContext(UserContext);
const navigate = useNavigate();

const handleChange =(e) =>{
    setForm({...form, [e.target.name]: e.target.value});
}
const handleSubmit =(e) =>{
    e.preventDefault();
    const newUser ={id: state.length +1, name: form.name, email: form.email}
    setState([...state, newUser])
    navigate("/");
}
  return (
    <div className='form-container'>
         <h2>Add New User</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <input name="name" placeholder="Enter Name" onChange={handleChange} required />
        <input name="email" placeholder="Enter Email" onChange={handleChange} required />
        <button type="submit">Submit</button>
      </form>

    </div>
  )
}

export default AddUser