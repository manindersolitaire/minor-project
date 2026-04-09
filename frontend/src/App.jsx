import React from 'react'
import Header from './components/Header'
import { Route, Routes } from 'react-router-dom'
import Blogs from './pages/Blogs'
import Login from './pages/Login'
import Register from './pages/Register'
import { ToastContainer} from 'react-toastify';
import UserBlogs from './pages/UserBlogs'
import CreateBlog from './pages/CreateBlog'
import BlogDetails from './pages/BlogDetails'

const App = () => {
  return (
    <>
    <Header/>
    <ToastContainer/>
    <Routes>
      {/* <h1>Blog App</h1> */}
      <Route path='/' element={<Blogs/>}/>
      <Route path='/blogs' element={<Blogs/>}/>
      <Route path='/blog-details/:id' element={<BlogDetails/>}/>
      <Route path='/myblogs' element={<UserBlogs/>}/>
      <Route path='/addblog' element={<CreateBlog/>}/>
      <Route path='/login' element={<Login/>}/>
      <Route path='/register' element={<Register/>}/>
    </Routes>
    </>
  )
}

export default App
