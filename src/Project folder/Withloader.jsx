import React from 'react'

const Withloader = (Component) => {

    return function WrappedComponent({ state1, ...props}){
        if(state1) return  <h3 style={{ textAlign: "center" }}>Loading...</h3>;
    return <Component {...props} />;
   
    }
 
  
}

export default Withloader