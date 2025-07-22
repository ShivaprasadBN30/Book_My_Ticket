import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast, ToastContainer } from 'react-toastify'

const Register = () =>{
     let [formData, setFormData] = useState({
        name:" ",
        email:" ",
        phone:" ",
      })
       let navigate = useNavigate()
      let { name, email, phone } = formData
      let handleChange = (e) => {
     setFormData({ ...formData, [e.target.name]: e.target.value })
      }
    let handleSubmit = (e) => {
    e.preventDefault();
    axios.post(`http://localhost:3000/register`,formData)
      .then((res) => {
        console.log(res)
        toast.success("Registered sucessfully")

        setTimeout(() => {
          navigate('/login')
        }, 3000)

      }).catch((err) => {
        console.log(err)
      })
  }
  return (
    <div className="booking-container">
       <ToastContainer/>
      <h1>Register</h1>
     
      <form onSubmit={handleSubmit} className="booking-form">
        <label htmlFor="name">Enter Your Name:</label>
        <input type="text" id='name' name='name' value={name} onChange={handleChange} placeholder='Enter Name' required />
        <label htmlFor="email">Enter Your Email:</label>
        <input type="email" id='email' name='email' value={email} onChange={handleChange} placeholder='Enter Email' required/>
        <label htmlFor="phone">Enter Your Phone Number:</label>
        <input type="tel" id='phone' name='phone' value={phone} onChange={handleChange} placeholder='Enter Phone Number' required/>
        <button>Register</button>
      </form>
    </div>
  )
 }
 export default Register
