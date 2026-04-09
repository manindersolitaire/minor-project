import * as React from 'react';
import {toast} from 'react-toastify'
import {
  Card,
  CardHeader,
  CardMedia,
  CardContent,
  Avatar,
  IconButton,
  Typography,
  Box
} from '@mui/material';
import { red } from '@mui/material/colors';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';
import {useNavigate} from 'react-router-dom'
export default function BlogCard({ title, description, image, username, time ,id}) {
 const navigate = useNavigate()
 const handleEdit = () => {
    navigate(`/blog-details/${id}`)
 }

 const handleDelete = async() => {
  try {
    const {data} =  await axios.delete(`/api/v1/blog/delete-blog/${id}`)
    if(data.success){
      toast.success('Blog Deleted Successfully')
      window.location.reload()
    }
  } catch (error) {
    console.log(error)
  }
 }
  return (
    <Card
      sx={{
        width: "100%",
        maxWidth: "800px",      // ✅ center + nice width
        margin: "auto",
        display: "flex",
        flexDirection: "column",
        boxShadow: 3,
        borderRadius: 2
      }}
    >

      {/* Top Icons */}
      <Box display="flex">
        <IconButton sx={{ marginLeft: "auto" }}>
          <EditIcon color="info" onClick = {handleEdit} />
        </IconButton>
        <IconButton>
          <DeleteIcon color="error"  onClick={handleDelete} />
        </IconButton>
      </Box>

      {/* Header */}
      <CardHeader
        avatar={
          <Avatar sx={{ bgcolor: red[500] }}>
            {username ? username.charAt(0).toUpperCase() : "U"}
          </Avatar>
        }
        title={
          <Typography variant="h6" fontWeight="bold">
            {title}
          </Typography>
        }
        subheader={new Date(time).toLocaleDateString()}
      />

      {/* Image */}
      <CardMedia
        component="img"
        height="300"   // ✅ bigger image (blog style)
        image={image}
        alt="blog image"
      />

      {/* Content */}
      <CardContent>
        <Typography
          variant="body1"
          color="text.secondary"
          sx={{
            lineHeight: 1.6
          }}
        >
          {description}
        </Typography>
      </CardContent>

    </Card>
  );
}