import React from 'react';
import SendInput from './SendInput';
import Messages from './Messages';
import { useSelector, useDispatch } from "react-redux";
import { setSelectedUser } from "../redux/userSlice";
import { IoArrowBack } from "react-icons/io5";

const MessageContainer = () => {
    const { selectedUser, authUser, onlineUsers } = useSelector(store => store.user);
    const dispatch = useDispatch();

    const isOnline = onlineUsers?.includes(selectedUser?._id);

    return (
        <>
            {selectedUser ? (
                <div className='flex flex-col w-full h-screen md:h-full md:min-w-[550px] bg-[#111827]'>

                    {/* Header */}
                    <div className='flex items-center gap-3 bg-zinc-800 text-white px-4 py-3 shadow-md'>

                        {/* Back button (Mobile Only) */}
                        <button
                            onClick={() => dispatch(setSelectedUser(null))}
                            className='md:hidden text-xl'
                        >
                            <IoArrowBack />
                        </button>

                        <div className={`avatar ${isOnline ? 'online' : ''}`}>
                            <div className='w-10 md:w-12 rounded-full'>
                                <img
                                    src={selectedUser?.profilePhoto}
                                    alt="user-profile"
                                />
                            </div>
                        </div>

                        <div className='flex flex-col'>
                            <h2 className='font-semibold text-sm md:text-base'>
                                {selectedUser?.fullName}
                            </h2>

                            <span className='text-xs text-gray-300'>
                                {isOnline ? "Online" : "Offline"}
                            </span>
                        </div>

                    </div>

                    {/* Messages */}
                    <div className='flex-1 overflow-hidden'>
                        <Messages />
                    </div>

                    {/* Input */}
                    <SendInput />

                </div>
            ) : (
                <div className='hidden md:flex md:min-w-[550px] flex-col justify-center items-center bg-[#111827] text-white'>

                    <h1 className='text-4xl font-bold mb-2'>
                        Hi, {authUser?.fullName} 👋
                    </h1>

                    <h2 className='text-xl text-gray-300'>
                        Let's start a conversation
                    </h2>

                </div>
            )}
        </>
    );
};

export default MessageContainer;