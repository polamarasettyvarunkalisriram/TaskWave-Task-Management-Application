
const taskmodel = require('../model/task');

const createtask = async (req, res) => {

    try {

        const {
            title,
            description,
            assigned_to,
            due_date
        } = req.body;

        const created_by = req.user.user_id;

        if (
            !title ||
            !description ||
            !assigned_to ||
            !due_date
        ) {
            return res.status(400).json({
                message: 'Fill all fields',
                status: 0
            });
        }

        const result = await taskmodel.createtask(
            title,
            description,
            assigned_to,
            created_by,
            due_date
        );

        return res.status(200).json({
            message: 'Task created successfully',
            status: 1,
            data: {
                task_id: result.insertId
            }
        });

    } catch (err) {

        console.log(err);

        return res.status(500).json({
            message: 'Error',
            error: err.message,
            status: 0
        });
    }
};

const gettaskid=async(req,res)=>{
    try{
const { user_id } = req.params;
        const result=await taskmodel.tasksbyid(user_id);
        return res.status(200).json({message:'get all the data in task id',status:1,data:result})
    }
    catch (err) {

        console.log(err);

        return res.status(500).json({
            message: 'Error',
            error: err.message,
            status: 0
        });
    }
}

const gettaskdata=async(req,res)=>{
    try{
        const user_id = req.user.user_id;

        const result=await taskmodel.alldata(user_id)
        return res.status(200).json({message:'list of user data ',data:{taskcount:result[0].taskcount},status:1})
    }
    catch(err){
    return res.status(400).json({message:'error',status:0});
  }
}

const getalltasks=async(req,res)=>{
     try{
        const result=await taskmodel.getalltaskbyuser();
        return res.status(200).json({message:'task data',status:1,totaltask:result.totaltask,data:result.data})
     }
      catch(err){
    return res.status(400).json({message:'error',status:0});
  }
}
module.exports = {
    createtask,gettaskid,gettaskdata,getalltasks
};