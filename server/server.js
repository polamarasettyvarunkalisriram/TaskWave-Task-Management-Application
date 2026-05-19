const express=require('express');
const dotenv=require('dotenv');
const cors=require('cors');
const app=express();
const {connection}=require('./config/db');
const authrouter=require('./routes/authrouter');
const userrouter=require('./routes/userrouter');
const taskrouter=require('./routes/taskroutes');
app.use(express.json());
app.use(cors());
dotenv.config();
connection();

app.use('/',authrouter);
app.use('/',userrouter);
app.use('/',taskrouter);
const PORT=process.env.PORT || 9700;

app.listen(PORT,()=>{
    console.log(`http://localhost:${PORT}`);
})