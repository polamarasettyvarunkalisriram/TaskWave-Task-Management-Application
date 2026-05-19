import React, { useState } from "react";
import { data, useNavigate } from "react-router-dom";
import axios from 'axios'
const Login = () => {
    const navigate = useNavigate()
    const [enter,setlogin]=useState({
        email:'',
        password:''
    })
    const loginsubmit=async(e)=>{
        e.preventDefault();
        try{
            const result=await axios.post('http://localhost:9700/login',enter)
            if(result.data.status===1){
                                localStorage.setItem('token',result.data.token);

                alert('login succesfully');
                navigate('/Home');
            }
        }
        catch(err){
            console.log(err);
        }
    }
    return (
        <div
            className="d-flex justify-content-center align-items-center vh-100"
            style={{
                background: "linear-gradient(135deg, #0f172a, #1e293b)",
            }}
        >
            <form onSubmit={loginsubmit}>
            <div
                className="card shadow-lg border-0 p-4"
                style={{
                    width: "400px",
                    borderRadius: "15px",
                    background: "#ffffff",
                }}
            >
                <h3 className="text-center fw-bold mb-4">Login</h3>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Email</label>
                    <input
                    value={enter.email}
                    onChange={(e)=>{setlogin({...enter,email:e.target.value})}}
                        type="email"
                        className="form-control"
                        placeholder="Enter your email"
                        style={{ borderRadius: "8px" }}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label fw-semibold">Password</label>
                    <input
                     value={enter.password}
                    onChange={(e)=>{setlogin({...enter,password:e.target.value})}}
                        type="password"
                        className="form-control"
                        placeholder="Enter your password"
                        style={{ borderRadius: "8px" }}
                    />
                </div>

                <button
                    className="btn btn-primary w-100 fw-semibold"
                    type="submit"
                    style={{
                        borderRadius: "8px",
                        padding: "10px",
                    }}
                >
                    Sign In
                </button>

                <p className="text-center mt-3 mb-0" style={{ fontSize: "14px" }}>
                    Don’t have an account? <span onClick={() => navigate('/register')} style={{ color: "blue", cursor: "pointer" }}>Register</span>
                </p>
            </div>
            </form>
        </div>
    );
};

export default Login; 