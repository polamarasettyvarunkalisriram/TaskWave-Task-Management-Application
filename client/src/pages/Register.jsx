import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
    FaUser,
    FaEnvelope,
    FaLock,
    FaUserShield,
    FaArrowRight,
    FaTasks
} from "react-icons/fa";

const Register = () => {

    const navigate = useNavigate();

    const [formdata, setformdata] = useState({
        name: "",
        email: "",
        password: "",
        roles: ""
    });

    const registerform = async (e) => {

        e.preventDefault();

        try {

            const result = await axios.post(
                "http://localhost:9700/register",
                formdata
            );

            if (result.data.status === 1) {

                alert("Register Successful");

                navigate("/");

            }

        } catch (err) {

            console.log(err);

            alert("Registration Failed");

        }
    };

    return (

        <div
            className="d-flex justify-content-center align-items-center"
            style={{
                minHeight: "100vh",
                background:
                    "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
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
                            "linear-gradient(135deg, #7f00ff, #e100ff)"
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

                                <FaTasks size={30} />

                            </div>

                            <h1 className="fw-bold ms-3">
                                TaskWave
                            </h1>

                        </div>

                        <h2 className="fw-bold mb-3">
                            Start Managing Tasks Efficiently 🚀
                        </h2>

                        <p
                            style={{
                                lineHeight: "1.8",
                                fontSize: "17px",
                                opacity: 0.9
                            }}
                        >
                            Create your TaskWave account and
                            organize tasks, collaborate with
                            teams, and boost productivity with
                            a modern workflow experience.
                        </p>

                    </div>

                </div>

                {/* Right Side */}
                <div
                    className="col-lg-6 d-flex justify-content-center align-items-center p-4"
                >

                    <form
                        onSubmit={registerform}
                        style={{
                            width: "100%",
                            maxWidth: "420px"
                        }}
                    >

                        <div className="text-center mb-4">

                            <h2
                                className="fw-bold"
                                style={{
                                    color: "#302b63"
                                }}
                            >
                                Create Account ✨
                            </h2>

                            <p className="text-muted">
                                Register to continue to TaskWave
                            </p>

                        </div>

                        {/* Name */}
                        <div className="mb-3">

                            <label className="form-label fw-semibold">
                                Full Name
                            </label>

                            <div
                                className="input-group"
                                style={{
                                    borderRadius: "12px",
                                    overflow: "hidden"
                                }}
                            >

                                <span className="input-group-text bg-light border-0">
                                    <FaUser />
                                </span>

                                <input
                                    type="text"
                                    className="form-control border-0 bg-light"
                                    placeholder="Enter your name"
                                    value={formdata.name}
                                    onChange={(e) =>
                                        setformdata({
                                            ...formdata,
                                            name: e.target.value
                                        })
                                    }
                                    style={{
                                        padding: "12px"
                                    }}
                                />

                            </div>

                        </div>

                        {/* Email */}
                        <div className="mb-3">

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
                                    value={formdata.email}
                                    onChange={(e) =>
                                        setformdata({
                                            ...formdata,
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
                        <div className="mb-3">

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
                                    placeholder="Enter password"
                                    value={formdata.password}
                                    onChange={(e) =>
                                        setformdata({
                                            ...formdata,
                                            password: e.target.value
                                        })
                                    }
                                    style={{
                                        padding: "12px"
                                    }}
                                />

                            </div>

                        </div>

                        {/* Role */}
                        <div className="mb-4">

                            <label className="form-label fw-semibold">
                                Select Role
                            </label>

                            <div
                                className="input-group"
                                style={{
                                    borderRadius: "12px",
                                    overflow: "hidden"
                                }}
                            >

                                <span className="input-group-text bg-light border-0">
                                    <FaUserShield />
                                </span>

                                <select
                                    className="form-select border-0 bg-light"
                                    value={formdata.roles}
                                    onChange={(e) =>
                                        setformdata({
                                            ...formdata,
                                            roles: e.target.value
                                        })
                                    }
                                    style={{
                                        padding: "12px"
                                    }}
                                >

                                    <option value="">
                                        Select Role
                                    </option>

                                    <option value="user">
                                        User
                                    </option>

                                    <option value="admin">
                                        Admin
                                    </option>

                                </select>

                            </div>

                        </div>

                        {/* Button */}
                        <button
                            type="submit"
                            className="btn w-100 text-white fw-semibold"
                            style={{
                                background:
                                    "linear-gradient(135deg, #fc466b, #3f5efb)",
                                borderRadius: "12px",
                                padding: "12px",
                                border: "none",
                                fontSize: "16px"
                            }}
                        >

                            Register
                            <FaArrowRight className="ms-2" />

                        </button>

                        {/* Login */}
                        <p
                            className="text-center mt-4"
                            style={{
                                fontSize: "15px"
                            }}
                        >

                            Already have an account?

                            <span
                                onClick={() => navigate("/")}
                                style={{
                                    color: "#7f00ff",
                                    cursor: "pointer",
                                    fontWeight: "600",
                                    marginLeft: "5px"
                                }}
                            >
                                Login
                            </span>

                        </p>

                    </form>

                </div>

            </div>

        </div>
    );
};

export default Register;