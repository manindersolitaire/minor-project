
import React, { useState } from 'react'
import { Box, Button, TextField, Typography } from '@mui/material'
import { useDispatch } from 'react-redux'
import {authActions} from '../redux/store'
import { toast } from 'react-toastify'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
const Login = () => {
  const dispatch = useDispatch()
  const navigate =  useNavigate()
  const [inputs, setInputs] = useState({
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
      const { data } = await axios.post("/api/v1/user/login", {
        email : inputs.email,
        password : inputs.password
      })
      if(data.success){
        localStorage.setItem('userId', data?.user._id)
        dispatch(authActions.login())
        toast.success("Login Successfully")
        navigate('/')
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
      >Login</Typography>
      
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

export default Login
