import React, { useEffect, useState } from 'react'
import { Box, Button, InputLabel, TextField, Typography } from '@mui/material'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
import { toast } from 'react-toastify'

const BlogDetails = () => {
  const navigate =  useNavigate()
  const [blog,setBlog] = useState({})
  const id  =  useParams().id
  const [inputs, setInputs] = useState({})


  const getBlogDetail = async () => {
    try {
        const {data} =  await axios(`/api/v1/blog/single-blog/${id}`)
        if(data.success){
            setBlog(data.blog)
            setInputs({
                title : data.blog.title,
                description : data.blog.description,
                image : data.blog.image
            })
        }
    } catch (error) {
        console.log(error)
    }
  }

  useEffect(()=>{
    getBlogDetail()
  }, [id])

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
      const { data } = await axios.put(`/api/v1/blog/update-blog/${id}`, {
        title : inputs.title,
        description : inputs.description,
        image : inputs.image,
        user : id
      })
      if(data.success){
        toast.success("Blog Updated!")
        navigate('/myblogs')
      }
    } catch (error) {
     console.log(error) 
    }
  }
  return (
    <>
    <form onSubmit={handleSubmit}>
        <Box width={"80%"} border={3} borderRadius={10} padding={3} margin={"auto"} boxShadow={'10px 10px 20px #ccc'} display={"flex"}
        flexDirection={"column"}
        marginTop={"30px"}
        >
        <Typography variant='h2' textAlign={"center"} fontWeight={"bold"} padding={3} color='gray'>
            Create A Blog
        </Typography>
        <InputLabel sx={{mb: 1, mt: 2 , fontSize: "24px" , fontWeight: "bold"}}>Title</InputLabel>
        <TextField name="title" value={inputs.title} onChange={handleChange} margin='normal' variant='outlined' required />
        <InputLabel sx={{mb: 1, mt: 2 , fontSize: "24px" , fontWeight: "bold"}}>Description</InputLabel>
        <TextField name="description" value={inputs.description} onChange={handleChange} margin='normal' variant='outlined' required />
        <InputLabel sx={{mb: 1, mt: 2 , fontSize: "24px" , fontWeight: "bold"}}>Image</InputLabel>
        <TextField name='image' value={inputs.image} onChange={handleChange} margin='normal' variant='outlined' required/>
        <Button type='submit' color='primary' variant='contained'>SUBMIT</Button>
        </Box>

      </form>
    </>
  )
}

export default BlogDetails
