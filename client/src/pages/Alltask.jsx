import React, { useEffect, useState } from "react";
import Slidernavbar from "../components/Slidernavbar";

import {
  FaTasks,
  FaClock,
  FaExclamationTriangle,
  FaCheckCircle,
  FaPlus,
  FaEdit,
  FaTrash,
} from "react-icons/fa";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Alltask = () => {
  const navigate=useNavigate();
        const [taskdata,settaskdata]=useState([]);
const [totaltask, settotaltask] = useState(0);
        useEffect(()=>{

            const gettaskdata=async()=>{
              try{
                const result=await axios.get('http://localhost:9700/alltask');
                if(result.data.status===1){
                  settaskdata(result.data.data);
                  settotaltask(result.data.totaltask);
                }
              }
              catch(err){
                console.log('error',err)
            }
            }
            gettaskdata();
        },[])





  return (
    <div
      className="d-flex"
      style={{
        background: "#0f172a",
        minHeight: "100vh",
      }}
    >
      {/* SIDEBAR */}
      <Slidernavbar />

      {/* MAIN CONTENT */}
      <div
        className="container-fluid"
        style={{
          marginLeft: "290px",
          padding: "30px",
        }}
      >
        {/* PAGE HEADER */}
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
          <div>
            <h2
              className="fw-bold text-white mb-1"
              style={{ fontSize: "34px" }}
            >
              All Tasks
            </h2>

            <p
              className="mb-0"
              style={{ color: "#94a3b8" }}
            >
              Manage all tasks from one place
            </p>
          </div>

          <button
            className="btn text-white fw-semibold px-4 py-3" onClick={()=>{navigate('/adduser')}}
            style={{
              borderRadius: "18px",
              background:
                "linear-gradient(135deg,#3b82f6,#9333ea)",
              border: "none",
              boxShadow:
                "0 12px 25px rgba(59,130,246,0.35)",
            }}
          >
            <FaPlus className="me-2" />
            Create Task
          </button>
        </div>

        {/* STATUS CARDS */}
        <div className="row g-4 mb-4">
          {/* ALL TASKS */}
          <div className="col-12 col-sm-6 col-xl-3">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "24px",
                background:
                  "linear-gradient(135deg,#1e293b,#0f172a)",
                color: "white",
              }}
            >
              <div className="card-body d-flex justify-content-between align-items-center p-4">
                <div>
                  <p
                    className="mb-2"
                    style={{
                      color: "#94a3b8",
                      fontSize: "14px",
                    }}
                  >
                    All Tasks
                  </p>

                  <h2 className="fw-bold mb-0">
                    {totaltask}
                  </h2>
                </div>

                <div
                  className="d-flex justify-content-center align-items-center"
                  style={{
                    width: "65px",
                    height: "65px",
                    borderRadius: "20px",
                    background:
                      "rgba(59,130,246,0.15)",
                    color: "#3b82f6",
                    fontSize: "24px",
                  }}
                >
                  <FaTasks />
                </div>
              </div>
            </div>
          </div>

          {/* DUE TODAY */}
          <div className="col-12 col-sm-6 col-xl-3">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "24px",
                background:
                  "linear-gradient(135deg,#1e293b,#0f172a)",
                color: "white",
              }}
            >
              <div className="card-body d-flex justify-content-between align-items-center p-4">
                <div>
                  <p
                    className="mb-2"
                    style={{
                      color: "#94a3b8",
                      fontSize: "14px",
                    }}
                  >
                    Due Today
                  </p>

                  <h2 className="fw-bold mb-0">
                    12
                  </h2>
                </div>

                <div
                  className="d-flex justify-content-center align-items-center"
                  style={{
                    width: "65px",
                    height: "65px",
                    borderRadius: "20px",
                    background:
                      "rgba(245,158,11,0.15)",
                    color: "#f59e0b",
                    fontSize: "24px",
                  }}
                >
                  <FaClock />
                </div>
              </div>
            </div>
          </div>

          {/* OVERDUE */}
          <div className="col-12 col-sm-6 col-xl-3">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "24px",
                background:
                  "linear-gradient(135deg,#1e293b,#0f172a)",
                color: "white",
              }}
            >
              <div className="card-body d-flex justify-content-between align-items-center p-4">
                <div>
                  <p
                    className="mb-2"
                    style={{
                      color: "#94a3b8",
                      fontSize: "14px",
                    }}
                  >
                    Overdue
                  </p>

                  <h2 className="fw-bold mb-0">
                    5
                  </h2>
                </div>

                <div
                  className="d-flex justify-content-center align-items-center"
                  style={{
                    width: "65px",
                    height: "65px",
                    borderRadius: "20px",
                    background:
                      "rgba(239,68,68,0.15)",
                    color: "#ef4444",
                    fontSize: "24px",
                  }}
                >
                  <FaExclamationTriangle />
                </div>
              </div>
            </div>
          </div>

          {/* COMPLETED */}
          <div className="col-12 col-sm-6 col-xl-3">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "24px",
                background:
                  "linear-gradient(135deg,#1e293b,#0f172a)",
                color: "white",
              }}
            >
              <div className="card-body d-flex justify-content-between align-items-center p-4">
                <div>
                  <p
                    className="mb-2"
                    style={{
                      color: "#94a3b8",
                      fontSize: "14px",
                    }}
                  >
                    Completed
                  </p>

                  <h2 className="fw-bold mb-0">
                    90
                  </h2>
                </div>

                <div
                  className="d-flex justify-content-center align-items-center"
                  style={{
                    width: "65px",
                    height: "65px",
                    borderRadius: "20px",
                    background:
                      "rgba(34,197,94,0.15)",
                    color: "#22c55e",
                    fontSize: "24px",
                  }}
                >
                  <FaCheckCircle />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div
          className="card border-0 shadow-lg"
          style={{
            borderRadius: "24px",
            background:
              "linear-gradient(135deg,#1e293b,#0f172a)",
            color: "white",
          }}
        >
          <div className="card-body p-4">
            {/* FILTERS */}
            <div className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-center gap-3 mb-4">
              <h4 className="fw-bold mb-0">
                Task List
              </h4>

              <div className="d-flex flex-wrap gap-2">
                <button className="btn btn-primary rounded-pill px-4">
                  All
                </button>

                <button className="btn btn-outline-light rounded-pill px-4">
                  Due Today
                </button>

                <button className="btn btn-outline-light rounded-pill px-4">
                  Overdue
                </button>

                <button className="btn btn-outline-light rounded-pill px-4">
                  No Deadline
                </button>
              </div>
            </div>

            {/* TABLE */}
            <div className="table-responsive">
              <table className="table align-middle text-white">
                <thead>
                  <tr
                    style={{
                      background:
                        "rgba(255,255,255,0.06)",
                    }}
                  >
                    <th className="border-0 py-3">
                      #
                    </th>

                    <th className="border-0 py-3">
                      Title
                    </th>

                    <th className="border-0 py-3">
                      Description
                    </th>

                    <th className="border-0 py-3">
                      Assigned To
                    </th>

                    <th className="border-0 py-3">
                      Status
                    </th>

                    <th className="border-0 py-3">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody>
                  {taskdata.map((item,index)=>(

                 
                  <tr key={item.id}>
                    <td>#{item.id}</td>

                    <td>
                     {item.title}
                    </td>

                    <td>
                      {item.description}
                    </td>
                    <td>{item.name}</td>

                    <td>
                      <span className="badge bg-primary px-3 py-2">
                                             {item.status}

                      </span>
                    </td>

                    <td>
                      <button className="btn btn-sm btn-outline-info me-2 rounded-circle">
                        <FaEdit />
                      </button>

                      <button className="btn btn-sm btn-outline-danger rounded-circle">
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

      <style>
        {`
        @media(max-width:992px){
          .container-fluid{
            margin-left:0 !important;
            padding-top:90px !important;
          }
        }

        .table{
          --bs-table-bg: transparent;
        }

        .table td,
        .table th{
          color:white;
          border-color:rgba(255,255,255,0.08);
        }
        `}
      </style>
    </div>
  );
};

export default Alltask;