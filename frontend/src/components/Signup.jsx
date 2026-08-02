import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from "axios";
import toast from "react-hot-toast";
import { BASE_URL } from '..';

const Signup = () => {
    const [user, setUser] = useState({
        fullName: "",
        username: "",
        password: "",
        confirmPassword: "",
        gender: "",
    });

    const navigate = useNavigate();

    const handleCheckbox = (gender) => {
        setUser({ ...user, gender });
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                `${BASE_URL}/api/v1/user/register`,
                user,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                    withCredentials: true,
                }
            );

            if (res.data.success) {
                toast.success(res.data.message);
                navigate("/login");
            }
        } catch (error) {
            toast.error(error.response?.data?.message || "Signup failed");
            console.log(error);
        }

        setUser({
            fullName: "",
            username: "",
            password: "",
            confirmPassword: "",
            gender: "",
        });
    };

    return (
        <div className="w-full min-h-screen flex items-center justify-center px-4 py-6">

            <div className="w-full max-w-md p-6 md:p-8 rounded-xl shadow-xl bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border border-gray-100">

                <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-6">
                    Create Account
                </h1>

                <form onSubmit={onSubmitHandler}>

                    <div className="mb-3">
                        <label className="label">
                            <span className="label-text text-white">
                                Full Name
                            </span>
                        </label>

                        <input
                            value={user.fullName}
                            onChange={(e) =>
                                setUser({
                                    ...user,
                                    fullName: e.target.value,
                                })
                            }
                            className="input input-bordered w-full h-11"
                            type="text"
                            placeholder="Full Name"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="label">
                            <span className="label-text text-white">
                                Username
                            </span>
                        </label>

                        <input
                            value={user.username}
                            onChange={(e) =>
                                setUser({
                                    ...user,
                                    username: e.target.value,
                                })
                            }
                            className="input input-bordered w-full h-11"
                            type="text"
                            placeholder="Username"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="label">
                            <span className="label-text text-white">
                                Password
                            </span>
                        </label>

                        <input
                            value={user.password}
                            onChange={(e) =>
                                setUser({
                                    ...user,
                                    password: e.target.value,
                                })
                            }
                            className="input input-bordered w-full h-11"
                            type="password"
                            placeholder="Password"
                        />
                    </div>

                    <div className="mb-3">
                        <label className="label">
                            <span className="label-text text-white">
                                Confirm Password
                            </span>
                        </label>

                        <input
                            value={user.confirmPassword}
                            onChange={(e) =>
                                setUser({
                                    ...user,
                                    confirmPassword: e.target.value,
                                })
                            }
                            className="input input-bordered w-full h-11"
                            type="password"
                            placeholder="Confirm Password"
                        />
                    </div>

                    <div className="flex gap-6 my-5">

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={user.gender === "male"}
                                onChange={() => handleCheckbox("male")}
                                className="checkbox checkbox-sm"
                            />
                            <span className="text-white">
                                Male
                            </span>
                        </label>

                        <label className="flex items-center gap-2 cursor-pointer">
                            <input
                                type="checkbox"
                                checked={user.gender === "female"}
                                onChange={() => handleCheckbox("female")}
                                className="checkbox checkbox-sm"
                            />
                            <span className="text-white">
                                Female
                            </span>
                        </label>

                    </div>

                    <p className="text-center text-sm text-gray-300 my-4">
                        Already have an account?{" "}
                        <Link
                            to="/login"
                            className="text-blue-400 hover:underline"
                        >
                            Login
                        </Link>
                    </p>

                    <button
                        type="submit"
                        className="btn btn-primary w-full h-11"
                    >
                        Signup
                    </button>

                </form>

            </div>

        </div>
    );
};

export default Signup;