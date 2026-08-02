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
                <div className="flex flex-col flex-1 w-full md:min-w-[550px]">

                    {/* Header */}
                    <div className="flex items-center gap-3 bg-zinc-800 text-white px-4 py-2">

                        {/* Mobile Back Button */}
                        <button
                            onClick={() => dispatch(setSelectedUser(null))}
                            className="md:hidden text-xl"
                        >
                            <IoArrowBack />
                        </button>

                        <div className={`avatar ${isOnline ? "online" : ""}`}>
                            <div className="w-10 rounded-full">
                                <img
                                    src={selectedUser?.profilePhoto}
                                    alt="user-profile"
                                />
                            </div>
                        </div>

                        <div className="flex flex-col">
                            <p className="font-semibold">
                                {selectedUser?.fullName}
                            </p>

                            <span className="text-xs text-gray-300">
                                {isOnline ? "Online" : "Offline"}
                            </span>
                        </div>

                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-auto">
                        <Messages />
                    </div>

                    {/* Input */}
                    <SendInput />

                </div>
            ) : (
                <div className="hidden md:flex md:min-w-[550px] flex-col justify-center items-center">

                    <h1 className="text-4xl text-white font-bold">
                        Hi, {authUser?.fullName} 👋
                    </h1>

                    <h2 className="text-2xl text-white">
                        Let's start conversation
                    </h2>

                </div>
            )}
        </>
    );
};

export default MessageContainer;