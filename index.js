import express from "express";
import useSchema from "./db/schema.js";
import cors from "cors";
import "./db/connectDb.js";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
const PORT = process.env.PORT || 5400;
console.log("express is working");

app.get("/", (req, res) => {
  res.send("hello world");
});

app.post("/registerUser", async (req, res) => {
  const {name, email,profile,gender,phone} = req.body;
    const finalData = await useSchema.findOne({email:email});
    if(finalData){
        res.status(400).send("user already exist");
    }

    else{
        const data = new useSchema({
            name:name,
            email:email,
            profile:profile,
            gender:gender,
            phone:phone
        });
        const saveData = await data.save();
        res.status(200).send(saveData);
    }
  
});

app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});