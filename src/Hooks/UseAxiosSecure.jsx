import axios from "axios";
import UseAuth from "./UseAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const instance=axios.create({
  baseURL:'http://localhost:3000'
})

const UseAxiosSecure=()=>{
const {user, signOutUser}=UseAuth();
const navigate=useNavigate();

useEffect(()=>{
  // request interceptor
  const requestInterceptor=instance.interceptors.request.use((config)=>{
    const token=user.accessToken;
    if(token){

      console.log(config);
      config.headers.authorization=`Bearer ${token}`
    }
    return config;
  });
// response interceptor
instance.interceptors.response.use(res=>{
  return res;
},err=>{
   const status=err.status;
   if(status===401 || status===403){
    console.log('log out the user for bad request')
   }
   signOutUser()
   .then(()=>{
    // navigate user to the login page
    navigate('/register')
   })
})

  return ()=>{
    instance.headers.request.eject(requestInterceptor)
  }
},[user])

  // set token in the header for all the api call using axiosSecure hook 
  
return instance;
}
export default UseAxiosSecure;