const usercontroller=require('../model/user');

const getuserdata=async(req,res)=>{
    try{
        const result=await usercontroller.getuserlist()
        return res.status(200).json({message:'list of user data ',data:result,status:1})
    }
    catch(err){
    return res.status(400).json({message:'error',status:0});
  }
}

module.exports={getuserdata};