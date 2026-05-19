import axios from "axios";
import React, { useEffect, useState } from "react";
import {
    FaTachometerAlt,
    FaUser,
    FaUsers,
    FaBell,
    FaSignOutAlt,
    FaTasks,
    FaExclamationTriangle,
    FaCalendarTimes,
    FaClock,
    FaSpinner,
    FaCheckCircle,
    FaPlusCircle
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import Slidernavbar from "../components/Slidernavbar";
const Home = () => {
    const [user, setuser] = useState({});
    const [task, settask] = useState({});

    const [employeedata, setemployeedata] = useState({});
    const navigate = useNavigate();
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
    useEffect(() => {
        const gettaskdetails = async () => {
            try {
                const token = localStorage.getItem("token");
                const result = await axios.get(
                    "http://localhost:9700/taskdata",
                    {
                        headers: {
                            Authorization: token,
                        },
                    }
                );
                settask(result.data.data);
            } catch (err) {
                console.log(err);
            }
        };
        gettaskdetails();

    }, []);
    const logout = async () => {
        try {
            const result = await axios.get('http://localhost:9700/logout');
            if (result.data.status === 1) {
                localStorage.removeItem('token');
                alert("Logout successful");
                navigate("/");
            }
        }
        catch (err) {
            console.log(err);
        }
    }
    useEffect(() => {
        const getdetails = async () => {
            try {
                const result = await axios.get(
                    "http://localhost:9700/getdetails")
                if (result.data.status === 1) {
                    setemployeedata(result.data.data)
                }

            }
            catch (err) {
                console.log(err);
            }
        }
        getdetails()
    }, [])
    return (
        <div className="d-flex">

            <Slidernavbar />

            {/* Main Content */}
            {
                user.roles === "user" ?

                    <div
                        style={{
                            marginLeft: "260px",
                            padding: "25px",
                            width: "100%",
                            background: "#f4f6f9",
                            minHeight: "100vh"
                        }}
                    >

                        <h4 className="mb-4 fw-bold">
                            Task Overview
                        </h4>

                        <div className="d-flex flex-wrap gap-4">

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaTasks size={22} className="text-primary mb-2" />
                                <h6>All Tasks</h6>
                                <h4>{task.taskcount}</h4>
                            </div>

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaExclamationTriangle size={22} className="text-danger mb-2" />
                                <h6>Overdue</h6>
                                <h4>5</h4>
                            </div>

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaCalendarTimes size={22} className="text-warning mb-2" />
                                <h6>No Deadline</h6>
                                <h4>3</h4>
                            </div>

                        </div>

                        <div className="d-flex flex-wrap gap-4 mt-4">

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaClock size={22} className="text-secondary mb-2" />
                                <h6>Pending</h6>
                                <h4>7</h4>
                            </div>

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaSpinner size={22} className="text-info mb-2" />
                                <h6>In Progress</h6>
                                <h4>6</h4>
                            </div>

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaCheckCircle size={22} className="text-success mb-2" />
                                <h6>Completed</h6>
                                <h4>9</h4>
                            </div>

                        </div>

                    </div>

                    :

                    <div
                        style={{
                            marginLeft: "260px",
                            padding: "25px",
                            width: "100%",
                            background: "#f4f6f9",
                            minHeight: "100vh"
                        }}
                    >

                        <h4 className="mb-4 fw-bold">
                            Admin Dashboard
                        </h4>

                        <div className="d-flex flex-wrap gap-4">

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaUsers size={22} className="text-primary mb-2" />
                                <h6>Employees</h6>
                                <h4>{employeedata.Employeecount}</h4>
                            </div>

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaTasks size={22} className="text-primary mb-2" />
                                <h6>My Tasks</h6>
                                <h4>24</h4>
                            </div>

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaExclamationTriangle size={22} className="text-danger mb-2" />
                                <h6>Overdue</h6>
                                <h4>5</h4>
                            </div>

                        </div>

                        <div className="d-flex flex-wrap gap-4 mt-4">

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaCalendarTimes size={22} className="text-secondary mb-2" />
                                <h6>No Deadline Task</h6>
                                <h4>7</h4>
                            </div>

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaClock size={22} className="text-info mb-2" />
                                <h6>Due Today</h6>
                                <h4>6</h4>
                            </div>

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaBell size={22} className="text-warning mb-2" />
                                <h6>Notifications</h6>
                                <h4>9</h4>
                            </div>

                        </div>

                        <div className="d-flex flex-wrap gap-4 mt-4">

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaSpinner size={22} className="text-secondary mb-2" />
                                <h6>Pending</h6>
                                <h4>7</h4>
                            </div>

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaClock size={22} className="text-info mb-2" />
                                <h6>In Progress</h6>
                                <h4>6</h4>
                            </div>

                            <div className="card shadow-sm p-3 task-card" style={{ width: "220px" }}>
                                <FaCheckCircle size={22} className="text-success mb-2" />
                                <h6>Completed</h6>
                                <h4>9</h4>
                            </div>

                        </div>

                    </div>
            }

        </div>
    );
};

export default Home;