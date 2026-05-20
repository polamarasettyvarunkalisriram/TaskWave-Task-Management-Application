import React, { useEffect, useState } from 'react'
import Slidernavbar from '../components/Slidernavbar'

import {
  FaUserPlus,
  FaEdit,
  FaTrash,
  FaSearch
} from "react-icons/fa";

import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Mangeruser = () => {

  const navigate = useNavigate();

  const [user, setuser] = useState([]);

  const [search, setsearch] = useState('');

  // Get Users
  const getuserlist = async () => {

    try {

      const result = await axios.get(
        'http://localhost:9700/userslist'
      );

      if (result.data.status === 1) {

        setuser(result.data.data);

      }

    } catch (err) {

      console.log('error', err);

    }
  }

  useEffect(() => {

    getuserlist();

  }, []);

  // Delete User
  const delte = async (id) => {

    try {

      const result = await axios.delete(
        `http://localhost:9700/delete/${id}`
      );

      if (result.data.status === 1) {

        alert('User Deleted Successfully');

        setuser((prevUser) =>
          prevUser.filter(
            (item) => item.user_id !== id
          )
        );
      }

    } catch (err) {

      console.log('error', err);

    }
  }

  // Search Filter
  const filteredUsers = user.filter((item) =>
    item.name.toLowerCase().includes(
      search.toLowerCase()
    )
  );

  return (

    <div className="d-flex">

      <Slidernavbar />

      <div
        style={{
          marginLeft: "260px",
          padding: "30px",
          width: "100%",
          background: "#f1f5f9",
          minHeight: "100vh"
        }}
      >

        {/* Header */}
        <div
          className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-3"
        >

          <div>

            <h2
              className="fw-bold"
              style={{
                color: "#111827"
              }}
            >
              Manage Users
            </h2>

            <p
              className="text-muted mb-0"
            >
              Manage employees and admins
            </p>

          </div>

          <button
            className='btn text-white px-4 py-2 fw-semibold'
            style={{
              background:
                "linear-gradient(135deg,#6366f1,#8b5cf6)",
              border: "none",
              borderRadius: "12px"
            }}
            onClick={() => navigate('/adduser')}
          >

            <FaUserPlus className="me-2" />

            Add User

          </button>

        </div>

        {/* Top Cards */}
        <div className="row g-4 mb-4">

          <div className="col-lg-4 col-md-6">

            <div
              className="bg-white shadow-sm rounded-4 p-2"
            >

              <h6 className="text-muted">
                Total Users
              </h6>

              <h2
                className="fw-bold"
                style={{
                  color: "#4f46e5"
                }}
              >
                {user.length}
              </h2>

            </div>

          </div>

          <div className="col-lg-4 col-md-6">

            <div
              className="bg-white shadow-sm rounded-4 p-2"
            >

              <h6 className="text-muted">
                Admins
              </h6>

              <h2
                className="fw-bold"
                style={{
                  color: "#ec4899"
                }}
              >
                {
                  user.filter(
                    (item) =>
                      item.roles === "admin"
                  ).length
                }
              </h2>

            </div>

          </div>

          <div className="col-lg-4 col-md-6">

            <div
              className="bg-white shadow-sm rounded-4 p-2"
            >

              <h6 className="text-muted">
                Employees
              </h6>

              <h2
                className="fw-bold"
                style={{
                  color: "#10b981"
                }}
              >
                {
                  user.filter(
                    (item) =>
                      item.roles === "user"
                  ).length
                }
              </h2>

            </div>

          </div>

        </div>

        {/* Search */}
        <div
          className="bg-white shadow-sm rounded-4 p-2 mb-2 d-flex align-items-center"
        >

          <FaSearch
            className="text-muted me-3"
          />

          <input
            type="text"
            className="form-control border-0 shadow-none"
            placeholder="Search users..."
            value={search}
            onChange={(e) =>
              setsearch(e.target.value)
            }
          />

        </div>

        {/* Table */}
       <div
  className="card border-0 shadow-sm rounded-4"
>

  <div className="card-body">

    <div
      className="table-responsive"
      style={{
        maxHeight: "380px",
        overflowY: "auto"
      }}
    >

      <table
        className="table align-middle"
      >

        <thead
          style={{
            position: "sticky",
            top: 0,
            zIndex: 10
          }}
        >

          <tr
            style={{
              background: "#f8fafc"
            }}
          >

            <th
              style={{
                background: "#f8fafc",
                padding: "16px"
              }}
            >
              User ID
            </th>

            <th
              style={{
                background: "#f8fafc"
              }}
            >
              Full Name
            </th>

            <th
              style={{
                background: "#f8fafc"
              }}
            >
              Email
            </th>

            <th
              style={{
                background: "#f8fafc"
              }}
            >
              Role
            </th>

            <th
              className="text-center"
              style={{
                background: "#f8fafc"
              }}
            >
              Action
            </th>

          </tr>

        </thead>

        <tbody>

          {
            filteredUsers.map((item) => (

              <tr
                key={item.user_id}
              >

                <td
                  className="fw-semibold"
                >
                  TS-{item.user_id}
                </td>

                <td>
                  {item.name}
                </td>

                <td>
                  {item.email}
                </td>

                <td>

                  <span
                    className={
                      item.roles === "admin"
                        ? "badge bg-primary px-3 py-2"
                        : "badge bg-success px-3 py-2"
                    }
                  >

                    {item.roles}

                  </span>

                </td>

                <td
                  className="text-center"
                >

                  <button
                    className="btn btn-sm me-2"
                    style={{
                      background: "#facc15",
                      color: "#111827"
                    }}
                    onClick={() =>
                      navigate(
                        `/edit/${item.user_id}`
                      )
                    }
                  >

                    <FaEdit />

                  </button>

                  <button
                    className="btn btn-sm"
                    style={{
                      background: "#ef4444",
                      color: "white"
                    }}
                    onClick={() =>
                      delte(
                        item.user_id
                      )
                    }
                  >

                    <FaTrash />

                  </button>

                </td>

              </tr>

            ))
          }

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