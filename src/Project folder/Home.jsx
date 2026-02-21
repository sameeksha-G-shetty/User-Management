import React, { useContext, useEffect, useState } from 'react'
import UserContext from '../Project Context-Folder/UserContext'
import { useNavigate } from 'react-router-dom';
import WithLoader from '../Project folder/Withloader';
import UserCard from '../Project folder/UserCard';
import "./project.css"
import axios from 'axios';

const Home = () => {
    let {state, setState} =useContext(UserContext);
    let [state1, setState1] = useState(true);
    let navigate = useNavigate();

    useEffect(()=> {
      if(state.length === 0){
        axios.get("https://jsonplaceholder.typicode.com/users")
   .then(res =>{
    setState(res.data);
    setState1(false);
   })
   .catch(() => setState1(false));
    }
  
  else {
    setState1(false);
  }
}, [state, setState]);
    let EnhancedUserCard = WithLoader(UserCard);
  return (
    <div className='container'>     
       <h1>User Management</h1> 
       <button className="add-button" onClick={() => navigate("/add")}>+ Add User</button>
       <div className="user-list">
          {[...state].reverse().map(user => (
            <EnhancedUserCard key={user.id} user={user} state1={state1} />
          ))}
      </div>

    </div>
  )
}

export default Home