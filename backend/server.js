const express = require('express')
const cors = require('cors')
require('dotenv').config()
const connectDB = require('./config/db.js')


const chatRouter = require('./routes/chat');

const app = express()
connectDB()

app.use(cors())
app.use(express.json())

app.use('/api/chat', chatRouter);

const PORT = process.env.PORT

app.get('/', (req, res)=>{
  res.send('Backend server running')
})

app.listen(PORT, ()=>{
  console.log(`Backend server running on port ${PORT}`)
})