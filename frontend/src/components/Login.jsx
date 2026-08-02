import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from "react-hot-toast";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setAuthUser } from '../redux/userSlice';
import { BASE_URL } from '..';

const Login = () => {
    const [user, setUser] = useState({
        username: "",
        password: "",
    });

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post(
                `${BASE_URL}/api/v1/user/login`,
                user,
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                    withCredentials: true,
                }
            );

            dispatch(setAuthUser(res.data));
            navigate("/");
        } catch (error) {
            toast.error(error.response?.data?.message || "Login failed");
            console.log(error);
        }

        setUser({
            username: "",
            password: "",
        });
    };

    return (
        <div className="w-full min-h-screen flex items-center justify-center px-4 py-4">

            <div className="w-full max-w-md p-6 md:p-6 rounded-lg shadow-md bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-md bg-opacity-10 border border-gray-100">

                <h1 className="text-3xl font-bold text-center text-white mb-6">
                    Login
                </h1>

                <form onSubmit={onSubmitHandler}>

                    <div className="mb-4">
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
                            className="input input-bordered w-full h-10"
                            type="text"
                            placeholder="Username"
                        />
                    </div>

                    <div className="mb-4">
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
                            className="input input-bordered w-full h-10"
                            type="password"
                            placeholder="Password"
                        />
                    </div>

                    <p className="text-center text-sm my-4 text-gray-300">
                        Don't have an account?{" "}
                        <Link
                            to="/signup"
                            className="text-blue-400 hover:underline"
                        >
                            Signup
                        </Link>
                    </p>

                    <button
                        type="submit"
                        className="btn btn-block btn-sm border border-slate-700"
                    >
                        Login
                    </button>

                </form>

            </div>

        </div>
    );
};

export default Login;