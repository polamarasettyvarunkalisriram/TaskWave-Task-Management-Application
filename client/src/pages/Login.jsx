import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    FaTasks,
    FaEnvelope,
    FaLock,
    FaArrowRight
} from "react-icons/fa";

const Login = () => {

    const navigate = useNavigate();

    const [enter, setlogin] = useState({
        email: "",
        password: ""
    });

    const loginsubmit = async (e) => {

        e.preventDefault();

        try {

            const result = await axios.post(
                "http://localhost:9700/login",
                enter
            );

            if (result.data.status === 1) {

                localStorage.setItem(
                    "token",
                    result.data.token
                );

                alert("Login Successfully");

                navigate("/Home");

            }

        } catch (err) {

            console.log(err);

        }
    };

    return (

        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                minHeight: "100vh",
                background:
                     "linear-gradient(135deg, #0f0c29, #bfbecc, #24243e)",
                padding: "20px"
            }}
        >

            <div
                className="row shadow-lg overflow-hidden"
                style={{
                    width: "100%",
                    maxWidth: "1100px",
                    borderRadius: "25px",
                    background: "#fff"
                }}
            >

                {/* Left Side */}
                <div
                    className="col-lg-6 d-none d-lg-flex flex-column justify-content-center text-white p-5"
                    style={{
                        background:
                            "linear-gradient(135deg, #2563eb, #1d4ed8)"
                    }}
                >

                    <div>

                        <div
                            className="d-flex align-items-center mb-4"
                        >
                            <div
                                className="bg-white text-primary rounded-circle d-flex justify-content-center align-items-center"
                                style={{
                                    width: "70px",
                                    height: "70px"
                                }}
                            >
                                <FaTasks size={32} />
                            </div>

                            <h1 className="fw-bold ms-3">
                                TaskWave
                            </h1>
                        </div>

                        <h2 className="fw-bold mb-3">
                            Organize Your Work Smarter
                        </h2>

                        <p
                            style={{
                                lineHeight: "1.8",
                                fontSize: "17px",
                                opacity: 0.9
                            }}
                        >
                            Manage tasks, track productivity,
                            collaborate with teams, and stay
                            organized with TaskWave modern
                            task management platform.
                        </p>

                    </div>

                </div>

                {/* Right Side */}
                <div
                    className="col-lg-6 d-flex justify-content-center align-items-center p-4"
                >

                    <form
                        onSubmit={loginsubmit}
                        style={{
                            width: "100%",
                            maxWidth: "400px"
                        }}
                    >

                        <div className="text-center mb-4">

                            <h2
                                className="fw-bold"
                                style={{
                                    color: "#0f172a"
                                }}
                            >
                                Welcome Back 👋
                            </h2>

                            <p className="text-muted">
                                Login to continue to TaskWave
                            </p>

                        </div>

                        {/* Email */}
                        <div className="mb-4">

                            <label className="form-label fw-semibold">
                                Email Address
                            </label>

                            <div
                                className="input-group"
                                style={{
                                    borderRadius: "12px",
                                    overflow: "hidden"
                                }}
                            >

                                <span className="input-group-text bg-light border-0">
                                    <FaEnvelope />
                                </span>

                                <input
                                    type="email"
                                    className="form-control border-0 bg-light"
                                    placeholder="Enter your email"
                                    value={enter.email}
                                    onChange={(e) =>
                                        setlogin({
                                            ...enter,
                                            email: e.target.value
                                        })
                                    }
                                    style={{
                                        padding: "12px"
                                    }}
                                />

                            </div>

                        </div>

                        {/* Password */}
                        <div className="mb-4">

                            <label className="form-label fw-semibold">
                                Password
                            </label>

                            <div
                                className="input-group"
                                style={{
                                    borderRadius: "12px",
                                    overflow: "hidden"
                                }}
                            >

                                <span className="input-group-text bg-light border-0">
                                    <FaLock />
                                </span>

                                <input
                                    type="password"
                                    className="form-control border-0 bg-light"
                                    placeholder="Enter your password"
                                    value={enter.password}
                                    onChange={(e) =>
                                        setlogin({
                                            ...enter,
                                            password: e.target.value
                                        })
                                    }
                                    style={{
                                        padding: "12px"
                                    }}
                                />

                            </div>

                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="btn w-100 text-white fw-semibold"
                            style={{
                                background:
                                    "linear-gradient(135deg, #2563eb, #1d4ed8)",
                                borderRadius: "12px",
                                padding: "12px",
                                border: "none",
                                fontSize: "16px"
                            }}
                        >

                            Sign In
                            <FaArrowRight className="ms-2" />

                        </button>

                        {/* Register */}
                        <p
                            className="text-center mt-4"
                            style={{
                                fontSize: "15px"
                            }}
                        >

                            Don’t have an account?

                            <span
                                onClick={() =>
                                    navigate("/register")
                                }
                                style={{
                                    color: "#2563eb",
                                    cursor: "pointer",
                                    fontWeight: "600",
                                    marginLeft: "5px"
                                }}
                            >
                                Register
                            </span>

                        </p>

                    </form>

                </div>

            </div>

        </div>
    );
};

export default Login;