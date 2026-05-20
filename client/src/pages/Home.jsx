import axios from "axios";
import React, { useEffect, useState } from "react";

import {
    FaUsers,
    FaBell,
    FaTasks,
    FaExclamationTriangle,
    FaCalendarTimes,
    FaClock,
    FaSpinner,
    FaCheckCircle
} from "react-icons/fa";

import Slidernavbar from "../components/Slidernavbar";

const Home = () => {

    const [user, setuser] = useState({});
    const [task, settask] = useState({});
    const [employeedata, setemployeedata] = useState({});

    // Login User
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

    // Task Data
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

    // Employee Data
    useEffect(() => {

        const getdetails = async () => {

            try {

                const result = await axios.get(
                    "http://localhost:9700/getdetails"
                );

                if (result.data.status === 1) {

                    setemployeedata(result.data.data);

                }

            } catch (err) {

                console.log(err);

            }
        };

        getdetails();

    }, []);

    // Card Component
    const DashboardCard = ({
        icon,
        number,
        title,
        bgColor
    }) => {

        return (

            <div className="col-lg-3 col-md-6 col-sm-12">

                <div
                    className="bg-white rounded-4 shadow-sm p-4 d-flex align-items-center justify-content-between"
                    style={{
                        minHeight: "120px",
                        border: "1px solid #f1f5f9"
                    }}
                >

                    <div
                        className="d-flex align-items-center justify-content-center rounded-circle"
                        style={{
                            width: "65px",
                            height: "65px",
                            background: bgColor
                        }}
                    >
                        {icon}
                    </div>

                    <div className="text-end">

                        <h4
                            className="fw-bold mb-1"
                            style={{
                                color: "#111827"
                            }}
                        >
                            {number}
                        </h4>

                        <p
                            className="mb-0"
                            style={{
                                color: "#6b7280",
                                fontSize: "15px"
                            }}
                        >
                            {title}
                        </p>

                    </div>

                </div>

            </div>

        );
    };

    return (

        <div className="d-flex">

            <Slidernavbar />

            <div
                style={{
                    marginLeft: "260px",
                    width: "100%",
                    minHeight: "100vh",
                    background: "#f3f4f6",
                    padding: "30px"
                }}
            >

                {/* Heading */}
                <div className="mb-4">

                    <h2
                        className="fw-bold"
                        style={{
                            color: "#111827"
                        }}
                    >
                        Dashboard
                    </h2>

                    <p
                        style={{
                            color: "#6b7280"
                        }}
                    >
                        Welcome back, {user.name}
                    </p>

                </div>

                {/* USER DASHBOARD */}
                {
                    user.roles === "user" ?

                        <div className="row g-4">

                            <DashboardCard
                                icon={
                                    <FaTasks
                                        size={28}
                                        color="white"
                                    />
                                }
                                number={task.taskcount || 0}
                                title="All Tasks"
                                bgColor="#6366F1"
                            />

                            <DashboardCard
                                icon={
                                    <FaExclamationTriangle
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="5"
                                title="Overdue"
                                bgColor="#EF4444"
                            />

                            <DashboardCard
                                icon={
                                    <FaCalendarTimes
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="3"
                                title="No Deadline"
                                bgColor="#F59E0B"
                            />

                            <DashboardCard
                                icon={
                                    <FaClock
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="7"
                                title="Pending"
                                bgColor="#3B82F6"
                            />

                            <DashboardCard
                                icon={
                                    <FaSpinner
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="6"
                                title="In Progress"
                                bgColor="#8B5CF6"
                            />

                            <DashboardCard
                                icon={
                                    <FaCheckCircle
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="9"
                                title="Completed"
                                bgColor="#10B981"
                            />

                        </div>

                        :

                        // ADMIN DASHBOARD
                        <div className="row g-4">

                            <DashboardCard
                                icon={
                                    <FaUsers
                                        size={28}
                                        color="white"
                                    />
                                }
                                number={
                                    employeedata.Employeecount || 0
                                }
                                title="Employees"
                                bgColor="#6366F1"
                            />

                            <DashboardCard
                                icon={
                                    <FaTasks
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="24"
                                title="My Tasks"
                                bgColor="#3B82F6"
                            />

                            <DashboardCard
                                icon={
                                    <FaExclamationTriangle
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="5"
                                title="Overdue"
                                bgColor="#EF4444"
                            />

                            <DashboardCard
                                icon={
                                    <FaCalendarTimes
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="7"
                                title="No Deadline"
                                bgColor="#F59E0B"
                            />

                            <DashboardCard
                                icon={
                                    <FaClock
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="6"
                                title="Due Today"
                                bgColor="#0EA5E9"
                            />

                            <DashboardCard
                                icon={
                                    <FaBell
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="9"
                                title="Notifications"
                                bgColor="#EC4899"
                            />

                            <DashboardCard
                                icon={
                                    <FaSpinner
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="7"
                                title="Pending"
                                bgColor="#8B5CF6"
                            />

                            <DashboardCard
                                icon={
                                    <FaCheckCircle
                                        size={28}
                                        color="white"
                                    />
                                }
                                number="9"
                                title="Completed"
                                bgColor="#10B981"
                            />

                        </div>
                }

            </div>

        </div>
    );
};

export default Home;