import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios';
const Register = () => {
    const navigate = useNavigate();

    const [formdata, setformdata] = useState({
        name: '',
        email: '',
        password: '',
        roles: ''
    })
    const registerform = async (e) => {
        e.preventDefault()
        try {
            const result = await axios.post(`http://localhost:9700/register`, formdata);
            if (result.data.status == 1) {
                alert('Register successful')

                navigate('/')
            }
        }
        catch (err) {
            console.log(error);
            alert("Registration failed");
        }
    }

    return (
        <div
            className="d-flex justify-content-center align-items-center vh-100"
            style={{ background: "#f4f6f9" }}
        >
            <div
                className="card shadow-lg p-4"
                style={{
                    width: "400px",
                    borderRadius: "15px",
                    border: "none",
                }}
            >
                <h3 className="text-center fw-bold mb-1">Create Account</h3>
                <p className="text-center text-muted mb-4">
                    Register to get started
                </p>
                <form onSubmit={registerform}>
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Name</label>
                        <input
                            value={formdata.name}
                            onChange={(e) => setformdata({ ...formdata, name: e.target.value })}
                            type="text"
                            className="form-control"
                            placeholder="Enter your name"
                        />
                    </div>

                    {/* Email */}
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Email</label>
                        <input
                            value={formdata.email}
                            onChange={(e) => setformdata({ ...formdata, email: e.target.value })}
                            type="email"
                            className="form-control"
                            placeholder="Enter your email"
                        />
                    </div>

                    {/* Password */}
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Password</label>
                        <input
                            value={formdata.password}
                            onChange={(e) => setformdata({ ...formdata, password: e.target.value })}
                            type="password"
                            className="form-control"
                            placeholder="Enter password"
                        />
                    </div>

                    {/* Role */}
                    <div className="mb-3">
                        <label className="form-label fw-semibold">Role</label>

                        <select
                            className="form-select"
                            value={formdata.roles}
                            onChange={(e) =>
                                setformdata({ ...formdata, roles: e.target.value })
                            }
                        >
                            <option value="">Select Role</option>
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <button type="submit"
                        className="btn btn-primary w-100 fw-semibold"
                        style={{ borderRadius: "10px" }}
                    >
                        Register
                    </button>
                </form>
                <p className="text-center mt-3 mb-0" style={{ fontSize: "14px" }}>
                    Already have an account? <span className="text-primary" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Login</span>
                </p>
            </div>
        </div>
    );
};

export default Register;