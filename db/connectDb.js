import mongodb from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const database = process.env.DATABASE
// const usedata = mongodb.connect("mongodb+srv://divakarDB:mishra1234%40%40@cluster0.awmjgf5.mongodb.net/atlasdata").then(()=>{
//     console.log("database connect");
// }).catch()

const usedata = mongodb.connect(database).then(()=>{
    console.log("database connect");
}).catch()

