
// CREATE BLOG

import mongoose from "mongoose"
import blogModel from "../models/blogModel.js"
import userModel from "../models/userModel.js"

export const createBlogController = async(req,res)=>{
    try {
        const {title , description , image , user} = req.body
        // validation
        if(!title || !description || !image || !user){
            return res.status(400).send({
                success: false,
                message : 'Please fill all fields'
            })
        }

        const exisitingUser =  await userModel.findById(user)

        if(!exisitingUser){
            return res.status(404).send({
                success: false,
                message : 'Unable to find user',
                newBlog
            })
        }

        const newBlog = new blogModel({title, description, image, user})
        const session =  await mongoose.startSession()
        session.startTransaction()
        await newBlog.save({session})
        exisitingUser.blogs.push(newBlog)
        await exisitingUser.save({session})
        await session.commitTransaction()
        await newBlog.save()
        return res.status(201).send({
            success: true,
            message : 'Blog Created!',
            newBlog
        })

    } catch (error) {
        console.log(error)
        return res.status(500).send({
            message : 'Error in create blogs Controller',
            success : false,
            error
        })
    }
}

// GET ALL BLOGS

export const getAllBlogsController = async(req,res) => {
    try {
        const blogs =  await blogModel.find({}).populate("user")
        if(!blogs){
            return res.status(200).send({
                message : 'No Blog Found',
                success : false,
                error
            })
        }
        return res.status(200).send({
            message : 'All Blogs',
            success : true,
            blogs
        })
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            message : 'Error in get all blogs Controller',
            success : false,
            error
        })
    }
}

// UPDATE BLOG
export const updateBlogController = async(req,res)=>{
    try {
        const {id} = req.params
        const {title , description , image} = req.body
        const blog =  await blogModel.findByIdAndUpdate(id, {...req.body}, {new : true})

        return res.status(200).send({
            message : 'Blog Updated',
            success : true,
            blog

        })
    } catch (error) {
        return res.status(500).send({
            message : 'Error in update blogs Controller',
            success : false,
            error
        })
    }
}

// SINGLE BLOG

export const getSingleBlogController = async(req,res) => {
    try {
        const {id} = req.params
        const blog =  await blogModel.findById(id)
        
        if(!blog){
            return res.status(404).send({
                message : 'blog not found with this id',
                success : false,
                error
            })
        }
        return res.status(200).send({
            message : 'Single Blog',
            success : true,
            blog
        })
    } catch (error) {
        return res.status(500).send({
            message : 'Error in get single blog Controller',
            success : false,
            error
        })
    }
}

// DELETE BLOG
export const deleteBlogController = async(req,res)=>{
    try {
        const blog = await blogModel.findByIdAndDelete(req.params.id).populate("user")

        await blog.user.blogs.pull(blog)
        await blog.user.save()
        return res.status(200).send({
            message : 'Blog Deleted',
            success : true,
            
        })
    } catch (error) {
        return res.status(500).send({
            message : 'Error in delete blog Controller',
            success : false,
            error
        })
    }
}

// GET USER BLOG

export const userBlogController = async(req,res)=>{
    try {
        const userBlog =  await userModel.findById(req.params.id).populate('blogs')

        if(!userBlog){
            return res.status(404).send({
                message : 'blog not found with this id',
                success : false,
    
            })
        }
        return res.status(200).send({
            message : 'user Blogs',
            success : true,
            userBlog
        })
    } catch (error) {
        return res.status(500).send({
            message : 'Error in user blog Controller',
            success : false,
            error
        })
    }
}