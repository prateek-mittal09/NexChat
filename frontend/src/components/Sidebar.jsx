import React, { useState } from 'react';
import { BiSearchAlt2 } from "react-icons/bi";
import OtherUsers from './OtherUsers';
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setAuthUser, setOtherUsers, setSelectedUser } from '../redux/userSlice';
import { setMessages } from '../redux/messageSlice';
import { BASE_URL } from '..';

const Sidebar = () => {
    const [search, setSearch] = useState("");
    const { otherUsers, authUser } = useSelector((store) => store.user);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${BASE_URL}/api/v1/user/logout`, {
                withCredentials: true
            });

            navigate("/login");
            toast.success(res.data.message);

            dispatch(setAuthUser(null));
            dispatch(setMessages([]));
            dispatch(setOtherUsers(null));
            dispatch(setSelectedUser(null));
        } catch (error) {
            console.log(error);
        }
    };

    const searchSubmitHandler = (e) => {
        e.preventDefault();

        const conversationUser = otherUsers?.find((user) =>
            user.fullName.toLowerCase().includes(search.toLowerCase())
        );

        if (conversationUser) {
            dispatch(setOtherUsers([conversationUser]));
        } else {
            toast.error("User not found!");
        }
    };

    return (
        <div className='w-full md:w-[320px] h-full border-r border-slate-500 p-3 md:p-4 flex flex-col bg-[#1f2937]'>

            <form
                onSubmit={searchSubmitHandler}
                className='flex items-center gap-2'
            >
                <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className='input input-bordered rounded-md flex-1'
                    type="text"
                    placeholder='Search...'
                />

                <button
                    type='submit'
                    className='btn bg-zinc-700 text-white px-3'
                >
                    <BiSearchAlt2 className='w-5 h-5' />
                </button>
            </form>

            <div className="divider my-3"></div>

            <div className='flex-1 overflow-y-auto'>
                <OtherUsers />
            </div>

            <div className="mt-3 pt-3 border-t border-slate-600">

                <div className="flex items-center gap-3 mb-3">
                    <div className="avatar">
                        <div className="w-10 rounded-full">
                            <img
                                src={authUser?.profilePhoto}
                                alt="profile"
                            />
                        </div>
                    </div>

                    <div className='overflow-hidden'>
                        <h2 className="font-semibold text-white truncate">
                            {authUser?.username}
                        </h2>
                    </div>
                </div>

                <button
                    onClick={logoutHandler}
                    className="btn btn-sm w-full"
                >
                    Logout
                </button>

            </div>
        </div>
    );
};

export default Sidebar;