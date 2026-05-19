import axios from "axios";
import React, { useEffect, useState } from "react";

import {
  FaTachometerAlt,
  FaUser,
  FaUsers,
  FaBell,
  FaSignOutAlt,
  FaTasks,
  FaPlusCircle,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

const Slidernavbar = () => {

  const navigate = useNavigate();

  const [user, setuser] = useState({});

  useEffect(() => {

    const getlogindetails = async () => {

      try {

        const token = localStorage.getItem("token");

        const result = await axios.get(
          "http://localhost:9700/logindetails",
          {
            headers: {
              Authorization: token,
            },
          }
        );

        setuser(result.data.data);

      } catch (err) {

        console.log(err);

      }
    };

    getlogindetails();

  }, []);

  const logout = async () => {

    try {

      const result = await axios.get(
        "http://localhost:9700/logout"
      );

      if (result.data.status === 1) {

        localStorage.removeItem("token");

        alert("Logout successful");

        navigate("/");

      }

    } catch (err) {

      console.log(err);

    }
  };

  return (

    <>
    
      <style>

        {`

        .sidebar-main{

          width:280px;
          height:100vh;
          position:fixed;
          top:0;
          left:0;
          z-index:1000;

          background:
          linear-gradient(
          180deg,
          #0f172a,
          #111827,
          #1e293b
          );

          padding:25px 18px;

          border-top-right-radius:24px;
          border-bottom-right-radius:24px;

          overflow-y:auto;

        }

        .logo-box{

          width:75px;
          height:75px;

          border-radius:22px;

          background:
          linear-gradient(
          135deg,
          #3b82f6,
          #9333ea
          );

          font-size:26px;
          font-weight:bold;

          box-shadow:
          0 10px 30px rgba(59,130,246,0.35);

        }

        .user-card{

          background:
          rgba(255,255,255,0.06);

          border:1px solid rgba(255,255,255,0.08);

          border-radius:20px;

          backdrop-filter:blur(10px);

        }

        .avatar{

          width:55px;
          height:55px;

          border-radius:18px;

          background:
          linear-gradient(
          135deg,
          #06b6d4,
          #3b82f6
          );

          font-size:20px;
          font-weight:bold;

        }

        .sidebar-btn{

          border:none !important;

          border-radius:16px !important;

          padding:14px 18px !important;

          color:white !important;

          font-weight:500 !important;

          transition:0.3s;

        }

        .sidebar-btn:hover{

          background:
          linear-gradient(
          135deg,
          rgba(59,130,246,0.22),
          rgba(147,51,234,0.22)
          );

          transform:translateX(6px);

        }

        .logout-btn{

          border:none !important;

          border-radius:18px !important;

          background:
          linear-gradient(
          135deg,
          #ef4444,
          #dc2626
          ) !important;

          padding:14px !important;

          font-weight:600 !important;

          box-shadow:
          0 10px 25px rgba(239,68,68,0.35);

          transition:0.3s;

        }

        .logout-btn:hover{

          transform:translateY(-3px);

        }

        @media(max-width:992px){

          .sidebar-main{

            width:100%;
            height:auto;

            position:relative;

            border-radius:0;

          }

        }

        `}

      </style>

      <div className="sidebar-main text-white shadow-lg d-flex flex-column justify-content-between">

        {/* TOP SECTION */}
        <div>

          {/* LOGO */}
          <div className="mb-4 text-center">

            <div
              className="logo-box d-inline-flex justify-content-center align-items-center mb-3"
            >
              TW
            </div>

            <h3 className="fw-bold mb-1">
              TaskWave
            </h3>

            <small
              style={{
                color:"#94a3b8"
              }}
            >
              Productivity System
            </small>

          </div>

          {/* USER CARD */}
          <div className="user-card p-3 mb-4">

            <div className="d-flex align-items-center gap-3">

              <div className="avatar d-flex justify-content-center align-items-center">

                {user?.name?.charAt(0)}

              </div>

              <div>

                <h6 className="mb-1 fw-bold">
                  {user.name}
                </h6>

                <small
                  className="text-capitalize"
                  style={{
                    color:"#94a3b8"
                  }}
                >
                  {user.roles}
                </small>

              </div>

            </div>

          </div>

          {/* MENU */}
          <ul className="nav flex-column gap-2">

            <li>

              <button
                className="btn w-100 text-start sidebar-btn"
                onClick={() => navigate("/Home")}
              >
                <FaTachometerAlt className="me-3" />
                Dashboard
              </button>

            </li>

            {
              user.roles === "admin" && (

                <li>

                  <button
                    className="btn w-100 text-start sidebar-btn"
                    onClick={() => navigate("/Manageuser")}
                  >
                    <FaUsers className="me-3" />
                    Manage Users
                  </button>

                </li>

              )
            }

            {
              user.roles === "admin" && (

                <li>

                  <button
                    className="btn w-100 text-start sidebar-btn"
                    onClick={() => navigate("/task")}
                  >
                    <FaPlusCircle className="me-3" />
                    Create Task
                  </button>

                </li>

              )
            }

            <li>

              {
                user.roles === "admin" ?

                <button
                  className="btn w-100 text-start sidebar-btn"
                  onClick={() => navigate('/alltask')}
                >
                  <FaTasks className="me-3" />
                  All Tasks
                </button>

                :

                <button
                  className="btn w-100 text-start sidebar-btn"
                  onClick={() => navigate('/task')}
                >
                  <FaTasks className="me-3" />
                  My Tasks
                </button>

              }

            </li>

            <li>

              <button
                className="btn w-100 text-start sidebar-btn"
              >
                <FaUser className="me-3" />
                Profile
              </button>

            </li>

            <li>

              <button
                className="btn w-100 text-start sidebar-btn"
              >
                <FaBell className="me-3" />
                Notifications
              </button>

            </li>

          </ul>

        </div>

        {/* LOGOUT */}
        <div className="mt-4">

          <button
            className="btn logout-btn w-100 text-white"
            onClick={logout}
          >
            <FaSignOutAlt className="me-2" />
            Logout
          </button>

        </div>

      </div>

    </>

  );
};

export default Slidernavbar;