import express from "express"
import connectDB from "./config/db.js"
import studentRouter from './routes/studentRoutes.js'

import dns from 'node:dns';
dns.setServers(['8.8.8.8', '1.1.1.1']);

const app = express()

connectDB()
const PORT = 5000


app.use(express.json())


app.use("/users",studentRouter)



app.listen(PORT, () => {
    console.log(`Example server is running at ${PORT}`)
})