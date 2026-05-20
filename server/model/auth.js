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

const edituser=async(id,name,email,password,roles)=>{
    try{
        const sql='update users set name=?,email=?,password=?,roles=? where user_id=?'
        const [rows]=await db.execute(sql,[name,email,password,roles,id]);
      return rows
    }
      catch(err){
        throw err;
    }
}

const getsingleuser = async (id) => {

    try {

        const sql = `
            select * from users
            where user_id=?
        `;

        const [rows] = await db.execute(sql, [id]);

        return rows;

    } catch (err) {
        throw err;
    }
}

const getdeletes=async(id)=>{
    try{
         const sql='delete from users where user_id=?'
          const [rows] = await db.execute(sql, [id]);
    return rows;

    } catch (err) {
        throw err;
    }
}
module.exports={checkuser,newregister,totalcount,edituser,getsingleuser,getdeletes};