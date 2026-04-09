import express from 'express'
import { createBlogController, deleteBlogController, getAllBlogsController, getSingleBlogController, updateBlogController, userBlogController } from '../controllers/blogController.js'

const blogRouter = express.Router()


// GET || All Blogs
blogRouter.get('/all-blogs', getAllBlogsController)

// POST || create blog
blogRouter.post('/create-blog', createBlogController)

// PUT || update blog
blogRouter.put('/update-blog/:id', updateBlogController)

// GET || Single blog
blogRouter.get('/single-blog/:id', getSingleBlogController)

// GET || Delete Blog
blogRouter.delete('/delete-blog/:id', deleteBlogController)

// GET || USER BLOGS

blogRouter.get('/user-blog/:id', userBlogController)



export default blogRouter
