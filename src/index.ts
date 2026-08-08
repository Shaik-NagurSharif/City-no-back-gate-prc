console.log("Hello, Let's rock🥳!");

import express from "express";
import dotenv from "dotenv";

// load variables from .env into process.env
dotenv.config();

// // dot env
const Env = process.env;

// const nodeEnv = Env.NODE_ENV ?? "development";

// // Process.env values are always string or undefined

const port = Number(Env.PORT ?? 3000);

const app = express();
// const port = 3001;

app.get('/',(_req, res) =>{
    res.send("Hello, Let's Start🥳!")
});

app.get('/checking',(_req, res) =>{
    res.send("Checking done. It's working.....🥳🥳🥳🥳🥳🥳🥳🥳🥳🥳!")
});

app.get('/login',(_req,res)=>{
    res.send('<h1>Landed on Login page</h1>')
});

app.listen(port,()=>{
    console.log (`App is listening on port ${port}`)
});
