import axios from 'axios';
import React, { useState } from 'react'
import { FaUserPlus, FaTimes } from "react-icons/fa";
import { useNavigate } from 'react-router-dom';

const Adduser = () => {
     const navigate = useNavigate();

    const [formdata, setformdata] = useState({
        name: '',
        email: '',
        password: '',
        roles: ''
    });
    const useraddsubmit=async (e)=>{
        e.preventDefault();
        try{
            const result=await axios.post('http://localhost:9700/register',formdata)
            if(result.data.status===1){
                alert('add user')
                navigate('/Manageuser')
                
            }
        }
       catch (err) {
                console.log(err);
            }
    }
    return (

        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                minHeight: "100vh",
                background: "#f4f6f9"
            }}
        >
            <form onSubmit={useraddsubmit}>
            <div
                className="card shadow-lg border-0 p-4 rounded-4"
                style={{ width: "450px" }}
            >

                {/* Header */}
                <div className="text-center mb-4">

                    <div
                        className="bg-primary text-white d-inline-flex align-items-center justify-content-center rounded-circle mb-3"
                        style={{ width: "70px", height: "70px" }}
                    >
                        <FaUserPlus size={28} />
                    </div>

                    <h3 className="fw-bold">Add New User</h3>

                    <p className="text-muted">
                        Create a new employee or admin account
                    </p>

                </div>

                {/* Full Name */}
                <div className="mb-3">

                    <label className="form-label fw-semibold">
                        Full Name
                    </label>

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter full name"
                        value={formdata.name}
                        onChange={(e) =>
                            setformdata({
                                ...formdata,
                                name: e.target.value
                            })
                        }
                    />

                </div>

                {/* Email */}
                <div className="mb-3">

                    <label className="form-label fw-semibold">
                        Email Address
                    </label>

                    <input
                        type="email"
                        className="form-control"
                        placeholder="Enter email"
                        value={formdata.email}
                        onChange={(e) =>
                            setformdata({
                                ...formdata,
                                email: e.target.value
                            })
                        }
                    />

                </div>

                {/* Password */}
                <div className="mb-3">

                    <label className="form-label fw-semibold">
                        Password
                    </label>

                    <input
                        type="password"
                        className="form-control"
                        placeholder="Enter password"
                        value={formdata.password}
                        onChange={(e) =>
                            setformdata({
                                ...formdata,
                                password: e.target.value
                            })
                        }
                    />
                </div>
                <div className="mb-4">

                    <label className="form-label fw-semibold">
                        Select Role
                    </label>

                    <select
                        className="form-select"
                        value={formdata.roles}
                        onChange={(e) =>
                            setformdata({
                                ...formdata,
                                roles: e.target.value
                            })
                        }
                    >
                        <option value="">Choose role</option>
                        <option value="admin">Admin</option>
                        <option value="user">User</option>
                    </select>
                </div>
                <div className='d-flex gap-3'>
                    <button onClick={()=>navigate('/Manageuser')}
                        className="btn btn-outline-danger w-50 py-2 fw-semibold"
                    >
                        <FaTimes className="me-2" />
                        Cancel
                    </button>
                    <button type='submit'
                        className="btn btn-primary w-50 py-2 fw-semibold"
                    >
                        <FaUserPlus className="me-2" />
                        Add User
                    </button>
                </div>
            </div>
            </form>
        </div>
    )
}

export default Adduser