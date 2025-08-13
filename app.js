const express = require('express');
const app = express();
const dotenv = require('dotenv');
const path = require('path');
const connectDatabase = require('./config/connectDatabase');
dotenv.config({path:path.join(__dirname,'config','config.env')})

//importing the routes of product and orders
const products=require('./routes/product');
const orders=require('./routes/order');

connectDatabase();
//for prefix of the url
app.use(express.json());
app.use('/api/v1/',products);
app.use('/api/v1/',orders);


app.listen(process.env.PORT,()=>{
    console.log(`server listening to port ${process.env.PORT} in ${process.env.NODE_ENV}`)
}); 