import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import { setSelectedUser } from '../redux/userSlice';

const OtherUser = ({ user }) => {
    const dispatch = useDispatch();
    const { selectedUser, onlineUsers } = useSelector(store => store.user);

    const isOnline = onlineUsers?.includes(user._id);

    const selectedUserHandler = (user) => {
        dispatch(setSelectedUser(user));
    };

    return (
        <>
            <div
                onClick={() => selectedUserHandler(user)}
                className={`
                    flex items-center gap-3
                    p-2 md:p-3
                    rounded-lg
                    cursor-pointer
                    transition-all
                    duration-200
                    ${
                        selectedUser?._id === user?._id
                            ? "bg-zinc-200 text-black"
                            : "text-white hover:bg-zinc-700"
                    }
                `}
            >
                <div className={`avatar ${isOnline ? "online" : ""}`}>
                    <div className="w-10 md:w-12 rounded-full">
                        <img
                            src={user?.profilePhoto}
                            alt="user-profile"
                        />
                    </div>
                </div>

                <div className="flex flex-col flex-1 overflow-hidden">
                    <p className="font-medium truncate text-sm md:text-base">
                        {user?.fullName}
                    </p>

                    <span
                        className={`text-xs ${
                            isOnline
                                ? "text-green-400"
                                : "text-gray-400"
                        }`}
                    >
                        {isOnline ? "Online" : "Offline"}
                    </span>
                </div>
            </div>

            <div className="divider my-0 h-px"></div>
        </>
    );
};

export default OtherUser;