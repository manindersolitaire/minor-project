import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import colors from 'colors'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js'
import userRouter from './routes/userRoutes.js'
import blogRouter from './routes/blogRoutes.js'

// config
dotenv.config()
// dbconfig
connectDB()

const app =  express()

// middleware
app.use(cors())
app.use(express.json())
app.use(morgan('dev'))

// routes
app.get('/', (req,res)=>{
    res.send({
        "msg" : "Node Server"
    })
})
// user routes
app.use('/api/v1/user', userRouter)
// blog routes
app.use('/api/v1/blog', blogRouter)

// port
const PORT = process.env.PORT || 5000
// lisen
app.listen(PORT, ()=>{
    console.log(`Server running on ${process.env.DEV_MODE} mode port on ${PORT}`.bgCyan.white)
})