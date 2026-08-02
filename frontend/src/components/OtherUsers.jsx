import React from "react";
import OtherUser from "./OtherUser";
import useGetOtherUsers from "../hooks/useGetOtherUsers";
import { useSelector } from "react-redux";

const OtherUsers = () => {
    useGetOtherUsers();

    const { otherUsers } = useSelector((store) => store.user);
console.log("Other Users:", otherUsers);
    if (!otherUsers || otherUsers.length === 0) {
        return (
            <div className="flex h-full items-center justify-center text-gray-400 text-sm">
                No users found
            </div>
        );
    }

    return (
        <div className="flex-1 overflow-y-auto overflow-x-hidden">
            {otherUsers.map((user) => (
                <OtherUser key={user._id} user={user} />
            ))}
        </div>
    );
};

export default OtherUsers;