const mysql=require('mysql2/promise.js');


const db=mysql.createPool({
    host:'localhost',
    port:'3306',
    database:'task_wave',
    user:'root',
    password:'123456'
})


const connection=async ()=>{
    try{
        const getconnect=await db.getConnection();
        console.log('Databases connected');
    }
    catch(err){
        console.log('databases error',err);
    }
}


module.exports={db,connection}