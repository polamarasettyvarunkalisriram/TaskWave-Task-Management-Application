const {db}=require('../config/db');


const getuserlist=async ()=>{
    try{
        const sql='select * from users';
        const [rows]=await db.execute(sql);
        return rows;
    }
     catch(err){
        throw err;
    }
}

module.exports={getuserlist};