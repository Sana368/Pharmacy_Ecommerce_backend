const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv").config();
const routes = require("./routes");
const databaseConnection = require("./databaseConnection");


const servername=express();
servername.use(cors());
servername.use(express.json());
servername.use(routes);

const PORT=process.env.PORT ||5000;
servername.listen(PORT,()=>{
    console.log(`server is running on port ${PORT}`);
});
