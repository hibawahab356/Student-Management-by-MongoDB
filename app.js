import express from 'express'
import dotenv from 'dotenv'
import connectDB from './config/db.js'

import studentRoutes from './routes/studentRoutes.js'



connectDB()
const app = express()


const port = 5000

app.use(express.json())



app.use('/students', studentRoutes)








app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})