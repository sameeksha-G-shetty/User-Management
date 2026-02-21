import React, { useContext } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import AddUser from './Project folder/AddUser';
import Home from './Project folder/Home';
import Login from './Project folder/Login';
import SignUp from './Project folder/SignUp';
import { UserProvider } from './Project Context-Folder/UserContext';
import { AuthProvider,AuthContext } from './Project Context-Folder/AuthContext';


const ProtectedRoute = ({children}) => {
  const { isAuthenticated} = useContext(AuthContext);
  return  isAuthenticated ? children : <Navigate to ="/login"/>;
};
function App(){
  return (
    <BrowserRouter>
        <AuthProvider>
            <UserProvider>
              <Routes>
              <Route path ="/login" element={<Login/>}/>
             <Route path="/signup" element={<SignUp />} />
           <Route path="/"
           element={
            <ProtectedRoute>
              <Home />
              </ProtectedRoute>
           }/>
           <Route path="/add"
           element={
            <ProtectedRoute>
              <AddUser/>
              </ProtectedRoute>
           }
           />
              </Routes>
      
    </UserProvider>
    </AuthProvider>
    </BrowserRouter>
  )
}

export default App