import axios from 'axios'
import React, { useEffect, useState } from 'react'
import BlogCard from '../components/BlogCard'
import { Grid, Box, Typography } from '@mui/material'

const Blogs = () => {

  const [blogs, setBlogs] = useState([])
  const [loading, setLoading] = useState(true)

  const getAllBlogs = async () => {
    try {
      const { data } = await axios.get('/api/v1/blog/all-blogs')
      if (data?.success) {
        setBlogs(data.blogs)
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
    <Box sx={{ padding: 3 }}>
      {loading ? (
        <Typography align="center">Loading...</Typography>
      ) : (
        <Grid container spacing={3}>
          {blogs.map((blog) => (
            <Grid item xs={12} key={blog._id}>
              <BlogCard
                id={blog._id}
                title={blog.title}
                description={blog.description}
                image={blog.image}
                username={blog.user?.username}
                time={blog.createdAt}
              />
            </Grid>
          ))}
        </Grid>
      )}
    </Box>
  )
}

export default Blogs