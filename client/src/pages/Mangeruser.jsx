import React, { useEffect, useState } from 'react'
import Slidernavbar from '../components/Slidernavbar'
import { FaUserPlus, FaEdit, FaTrash } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Mangeruser = () => {
        const navigate = useNavigate();
    const [user,setuser]=useState([]);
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
    const delte=async(id)=>{
            try{
                const result=await axios.delete(`http://localhost:9700/delete/${id}`)
                if(result.data.status===1){
                              alert('User Deleted Successfully');
                              setuser((prevUser) =>
                prevUser.filter(
                    (item) => item.user_id !== id
                )
            );

                     getuserlist();
                }
            }
            catch(err){
                console.log('error',err)
            }
        }
  return (

    <div className="d-flex">

      <Slidernavbar />     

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
            <h3 className="fw-bold mb-1">Manage Users</h3>
            <p className="text-muted mb-0">
              Manage all employees and admins
            </p>
          </div>

          <button className='btn btn-primary px-4' onClick={()=>navigate('/adduser')}>
            <FaUserPlus className="me-2" />
            Add User
          </button>

        </div>
       <div className="card border-0 shadow-sm rounded-4">

  <div className="card-body">

    <div
      className="table-responsive"
      style={{
        maxHeight: "340px",
        overflowY: "auto"
      }}
    >

      <table className="table align-middle table-hover">

        <thead
          className="table-dark"
          style={{
            position: "sticky",
            top: 0,
            zIndex: 1
          }}
        >

          <tr>
            <th>User ID</th>
            <th>Full Name</th>
            <th>Email</th>
            <th>Role</th>
            <th className="text-center">Action</th>
          </tr>

        </thead>

        <tbody>

          {user.map((item) => (

            <tr key={item.user_id}>

              <td>Ts-{item.user_id}</td>

              <td>{item.name}</td>

              <td>{item.email}</td>

              <td>
                <span
                  className={
                    item.roles === "admin"
                      ? "badge bg-primary"
                      : "badge bg-success"
                  }
                >
                  {item.roles}
                </span>
              </td>

              <td className="text-center">

                <button className="btn btn-sm btn-warning me-2" onClick={()=>navigate(`/edit/${item.user_id}`)}>
                  <FaEdit />
                </button>

                <button className="btn btn-sm btn-danger" onClick={()=>delte(item.user_id)}>
                  <FaTrash />
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  </div>

</div>

      </div>

    </div>
  )
}

export default Mangeruser