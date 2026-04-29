import express from 'express'
import cors from 'cors'

const  port = 5000;

const app = express();

app.use(cors());

app.get('/', (req, res) =>{
    res.send("Hello from here (smiles mischieviously)")
});

app.listen(port, ()=> {
    console.log("Server is good to go")
});