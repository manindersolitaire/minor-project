import axios from 'axios'
import React, { useEffect, useState } from 'react'
import BlogCard from '../components/BlogCard'
import { Box } from '@mui/material'

const UserBlogs = () => {

  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  const getAllBlogs = async () => {
    try {
      const id =  localStorage.getItem('userId')
      const { data } = await axios.get(`/api/v1/blog/user-blog/${id}`)
      if (data?.success) {
        setBlogs(data.userBlog.blogs)
      }
    } catch (error) {
      console.log(error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getAllBlogs()
  }, [])

  return (
    <Box sx={{
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      alignItems: "center",
      margin: "auto",
      marginTop: "15px"
    }}>
      {loading ? (
        <p>Loading...</p>
      ) : (
        
        blogs.map((blog) => (
          <BlogCard
            key={blog._id}
            id={blog._id}
            title={blog.title}
            description={blog.description}
            image={blog.image}
            username={blog.user?.username}
            time={blog.createdAt}
          />
        ))
      )}
    </Box>
  )
}

export default UserBlogs