import React, { useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const Register = () => {
  const navigate =  useNavigate()

  const [inputs, setInputs] = useState({
    name :"",
    email : "",
    password : ""
  })

  const handleChange = (e) =>{
    setInputs((prevState) => ({
      ...prevState,
      [e.target.name] : e.target.value
    }))
  }

  const handleSubmit = async(e) => {
    e.preventDefault()
    // console.log(inputs)

    try {
      const { data } = await axios.post("/api/v1/user/register", {
        username : inputs.name,
        email : inputs.email,
        password : inputs.password
      })
      if(data.success){
        toast.success("User Registered Successfully")
      }
    } catch (error) {
     console.log(error) 
    }
  }
  return (
    <>
    <form onSubmit={handleSubmit}>
     <Box
     maxWidth={450}
     display={"flex"}
     flexDirection={"column"}
     alignItems={"center"}
     alignContent={"center"}
     margin={"auto"}
     marginTop={5}
     boxShadow={"10px 10px 20px #ccc"}
     padding={3}
     borderRadius={5}
     >
      <Typography
      padding={3}
      variant='h4'
      textAlign={"center"}
      >Register</Typography>
      <TextField placeholder='name' 
      margin='normal'
      type='text'
      name="name"
      onChange={handleChange}
      value={inputs.name}
      required
      />
      <TextField placeholder='email' 
      margin='normal'
      type='email'
      name="email"
      onChange={handleChange}
      value={inputs.email}
      required
      />
      <TextField placeholder='password' 
      margin='normal'
      type='password'
      name="password"
      onChange={handleChange}
      value={inputs.password}
      required
      />
      
      <Button type='submit'
      sx={{borderRadius:3, marginTop: 3}}
      variant='contained'
      color='primary'
      >Submit</Button>
      <Button
      sx={{borderRadius:3, marginTop: 3}}
      onClick={()=>navigate('/login')}
      >Already Regsitered ? Please Login</Button>
      </Box>  
      </form>
    </>
  )
}

export default Register
