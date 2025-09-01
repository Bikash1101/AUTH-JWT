require('dotenv').config()
const connectDB = require('../auth-practice/src/db/db')
const app = require('./src/app')



connectDB()

app.listen(3000 , ()=>{
    console.log("Server running on port 3000")
}) 