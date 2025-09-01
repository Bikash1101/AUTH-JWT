const mongoose = require('mongoose')


function connectDB(){
    mongoose.connect(process.env.MONGODB_URL)
    .then(() => {
        console.log("MongoDB connected Successfully")
    }).catch((err) => {
        console.log("MongoDb connection Failed:" , err )
    });
}

module.exports = connectDB