const express = require('express');
const cors = require('cors')
const dotenv = require('dotenv');
const connectDB = require("./DB-Connection/db");

const app = express()
app.use(express.json())
app.use(cors())
dotenv.config()

// connectDB();
let isConnected = false;

async function connectToMongoDB(){
    try {
        await mongoose.connect(process.env.MONGO_URL,{
            useNewUrlParser: true,
            useUnifiedTopology: true
        })
        isConnected = true;
        console.log("Connected to mongoDB");
        
    } catch (error) {
        console.error("Error connecting to mongoDB",error);
    }
}


//add middleware
app.use((req,res,next) => {
    if(!isConnected){
        connectToMongoDB();
    }
    next();
})


//Registration
app.use("/api", require("./Routes/register"));

//Login
app.use("/api", require("./Routes/login"));



// const PORT = process.env.PORT
// app.listen(PORT,()=>{
//     console.log(`Server is running on ${PORT}`);
    
// })


module.exports = app