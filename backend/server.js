const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();
const app = express();
const PORT = 3000;

mongoose.connect(process.env.MONGO_URI).then(()=>{
    console.log('connected to mongodb');
}).catch((err)=>{
    console.error('mongodb connection error:', err);
})

app.listen(PORT, ()=>{
    console.log(`Server is running on http://localhost:${PORT}`);
});