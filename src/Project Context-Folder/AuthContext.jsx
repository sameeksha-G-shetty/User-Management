import React, { createContext, useEffect, useState } from 'react'
export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    let [isAuthenticated,setIsAuthenticated] = useState(false);
    useEffect(()=>{
        const loggedIn =localStorage.getItem("loggedIn");
        if(loggedIn === "true") {
            setIsAuthenticated(true);
        }
    }, [])
    const login =() =>{
        localStorage.setItem("loggedIn", "true");
        setIsAuthenticated(true);
    }
const logout = ()=>{
    localStorage.removeItem("loggedIn");
    setIsAuthenticated(false);
}
  return (
    <AuthContext.Provider value ={{ isAuthenticated, login, logout}}>
        {children}
    </AuthContext.Provider>
  )
}

export default AuthContext