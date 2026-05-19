import React, { useEffect, useState } from 'react'
import Slidernavbar from '../components/Slidernavbar'
import {
  FaTasks,
  FaAlignLeft,
  FaCalendarAlt,
  FaUserPlus
} from "react-icons/fa";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Task = () => {

  const [formdata, setformdata] = useState({
    title: '',
    description: '',
    due_date: '',
    assigned_to: '',
  });
     const taskaddsubmit = async (e) => {

  e.preventDefault();

  try {

    const token = localStorage.getItem("token");

    const result = await axios.post(
      'http://localhost:9700/createtask',
      formdata,
      {
        headers: {
          Authorization: token
        }
      }
    );

    if (result.data.status === 1) {
      alert('Task created successfully');
      setformdata({
    title: '',
    description: '',
    due_date: '',
    assigned_to: ''
  });
    }

  } catch (err) {

    console.log(err);

  }
}
  const navigate = useNavigate();
    const [user,setuser]=useState([]);
    const [logindata, setlogindata] = useState({});
    useEffect(() => {

  const getlogindetails = async () => {

    try {

      const token = localStorage.getItem("token");

      const result = await axios.get(
        "http://localhost:9700/logindetails",
        {
          headers: {
            Authorization: token
          }
        }
      );

      if (result.data.status === 1) {
        setlogindata(result.data.data);
      }

    } catch (err) {
      console.log(err);
    }
  };

  getlogindetails();

}, []);
    useEffect(()=>{
        const getuserlist=async()=>{
            try{
                const result=await axios.get('http://localhost:9700/userslist')
                if(result.data.status===1){
                    setuser(result.data.data)
                }
            }
            catch(err){
                console.log('error',err)
            }
        }
        getuserlist();
    },[])
    const [task,settask]=useState([]);
    useEffect(()=>{
        const tasklist=async()=>{
            try{
                const result=await axios.get(`http://localhost:9700/tasklist/${logindata.user_id}`)
                if(result.data.status===1){
                    settask(result.data.data)
                }
            }
            catch(err){
                console.log('error',err)
            }
        }
        tasklist();
    },[logindata])
  return (

    <div className="d-flex">

      <Slidernavbar />
      {logindata.roles==="admin"?
      <div
        style={{
          marginLeft: "260px",
          padding: "25px",
          width: "100%",
          background: "#f4f6f9",
          minHeight: "100vh"
        }}
      >

        {/* Header */}
        <div className="mb-4">

          <h3 className="fw-bold mb-1">
            Create Task
          </h3>

          <p className="text-muted">
            Create and assign tasks to employees
          </p>

        </div>

        <form onSubmit={taskaddsubmit}>
        <div
          className="card border-0 shadow-sm rounded-4 p-4"
          style={{ maxWidth: "700px" }}
        >

          {/* Task Title */}
          <div className="mb-4">

            <label className="form-label fw-semibold">
              <FaTasks className="me-2 text-primary" />
              Task Title
            </label>

            <input
              type="text"
              className="form-control py-2"
              placeholder="Enter task title"
              value={formdata.title}
              onChange={(e) =>
                setformdata({
                  ...formdata,
                  title: e.target.value
                })
              }
            />

          </div>

          {/* Description */}
          <div className="mb-4">

            <label className="form-label fw-semibold">
              <FaAlignLeft className="me-2 text-primary" />
              Description
            </label>

            <textarea
              className="form-control"
              rows="5"
              placeholder="Enter task description"
              value={formdata.description}
              onChange={(e) =>
                setformdata({
                  ...formdata,
                  description: e.target.value
                })
              }
            ></textarea>

          </div>

          {/* Due Date */}
          <div className="mb-4">

            <label className="form-label fw-semibold">
              <FaCalendarAlt className="me-2 text-primary" />
              Due Date
            </label>

            <input
              type="date"
              className="form-control py-2"
              value={formdata.due_date}
              onChange={(e) =>
                setformdata({
                  ...formdata,
                  due_date: e.target.value
                })
              }
            />

          </div>

          {/* Assign To */}
        <div className="mb-4">

  <label className="form-label fw-semibold">
    <FaUserPlus className="me-2 text-primary" />
    Assign To
  </label>

  <select
    className="form-select py-2"
    value={formdata.assigned_to}
    onChange={(e) =>
      setformdata({
        ...formdata,
        assigned_to: e.target.value
      })
    }
  >

    <option value="">Select Employee</option>

    {user.map((item) => (

      <option
        key={item.user_id}
        value={item.user_id}
      >
        {item.name}
      </option>

    ))}

  </select>

</div>

          {/* Buttons */}
          <div className="d-flex gap-3">

            <button className="btn btn-outline-secondary w-50 py-2 fw-semibold">
              Cancel
            </button>

            <button className="btn btn-primary w-50 py-2 fw-semibold">
              <FaTasks className="me-2" />
              Create Task
            </button>

          </div>

        </div>
        </form>
      </div>:
      <div
  style={{
    marginLeft: "260px",
    padding: "25px",
    width: "100%",
    background: "#f4f6f9",
    minHeight: "100vh"
  }}
>

  <div className="d-flex justify-content-between align-items-center mb-4">

    <div>
      <h3 className="fw-bold mb-1">
        My Tasks
      </h3>

      <p className="text-muted mb-0">
        View all assigned tasks
      </p>
    </div>

  </div>

  <div className="row">

    {task.length > 0 ? (

      task.map((item) => (

        <div
          className="col-lg-4 col-md-6 mb-4"
          key={item.id}
        >

          <div className="card border-0 shadow-sm rounded-4 h-100">

            <div className="card-body">

              <div className="d-flex justify-content-between align-items-start mb-3">

                <h5 className="fw-bold text-primary">
                  {item.title}
                </h5>

                <span
                  className={
                    item.status === "completed"
                      ? "badge bg-success"
                      : item.status === "in_progress"
                      ? "badge bg-warning text-dark"
                      : "badge bg-secondary"
                  }
                >
                  {item.status}
                </span>

              </div>

              <p className="text-muted">
                {item.description}
              </p>

              <hr />

              <div className="d-flex justify-content-between">

                <div>
                  <small className="text-muted">
                    Due Date
                  </small>

                  <div className="fw-semibold">
                    {item.due_date}
                  </div>
                </div>

                <div>
                  <small className="text-muted">
                    Task ID
                  </small>

                  <div className="fw-semibold">
                    #{item.id}
                  </div>
                </div>

              </div>

            </div>

          </div>

        </div>

      ))

    ) : (

      <div className="text-center mt-5">

        <h5 className="text-muted">
          No Tasks Assigned
        </h5>

      </div>

    )}

  </div>

</div>
}



    </div>
  )
}

export default Task