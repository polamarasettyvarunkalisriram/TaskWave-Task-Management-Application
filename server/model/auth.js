const {db}=require('../config/db');

const checkuser=async(email)=>{
    try{
    const sql='select * from users where email=?';
    const [rows]=await db.execute(sql,[email])
    return rows
    }
    catch(err){
        throw err;
    }
}

const newregister=async(name,email,password,roles)=>{
    try{
    const sql=`insert into users(name,email,password,roles)values(?,?,?,?)`;
    const [rows]=await db.execute(sql,[name,email,password,roles]);
    return rows;
     }
    catch(err){
        throw err;
    }
}
const totalcount=async()=>{
    try{
        const sql='select count(*) as Employeecount from users where roles="user"'
        const [rows]=await db.execute(sql);
        return rows
    }
      catch(err){
        throw err;
    }
}



module.exports={checkuser,newregister,totalcount};