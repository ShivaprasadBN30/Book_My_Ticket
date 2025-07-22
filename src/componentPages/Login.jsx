import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'

const Login = () => {
    let [formData, setFormData] = useState({
            name:" ",
            email:" "  
          })
          let { name, email, phone } = formData
          let handleChange = (e) => {
     setFormData({ ...formData, [e.target.name]: e.target.value })
      }

    let[da,setda]=useState();
let navigate = useNavigate()

        useEffect(() => {
    axios.get('http://localhost:3000/register')  // replace with your API URL
      .then(res => {
        setda(res.data);
      })
      .catch(error => {
        console.error('Error fetching users:', error);
        
      });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    const matchedUser = da.find( (da) => da.name === name && da.email === email);

    if (matchedUser) {
        setTimeout(() => {
            navigate('/homepage');
            toast.success("Login Sucessfully")
        }, 1000);
      

    } else {
      toast.error("please check the details")
    }
  };
  
  
  
  
  return (
    <div className="booking-container">
       <ToastContainer/>
      <h1>Login</h1>

      <form onSubmit={handleSubmit} className="booking-form">
        <label htmlFor="name">Enter Your Name:</label>
        <input type="text" id='name' name='name' value={name} onChange={handleChange} placeholder='Enter Name' />
        <label htmlFor="email">Enter Your Email:</label>
        <input type="email" id='email' name='email' value={email} onChange={handleChange} placeholder='Enter Email' />
        <button >Login</button>
      </form>
   

    </div>
  )
}

export default Login
