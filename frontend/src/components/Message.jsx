import React, { useEffect, useRef } from "react";
import { useSelector } from "react-redux";

const Message = ({ message }) => {
    const scroll = useRef();
    const { authUser, selectedUser } = useSelector((store) => store.user);

    useEffect(() => {
        scroll.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [message]);

    const isSender = message?.senderId === authUser?._id;

    return (
        <div
            ref={scroll}
            className={`chat ${isSender ? "chat-end" : "chat-start"} px-2 py-1`}
        >
            <div className="chat-image avatar">
                <div className="w-8 md:w-10 rounded-full">
                    <img
                        src={
                            isSender
                                ? authUser?.profilePhoto
                                : selectedUser?.profilePhoto
                        }
                        alt="profile"
                    />
                </div>
            </div>

            <div
                className={`chat-bubble break-words max-w-[75%] md:max-w-md ${
                    isSender
                        ? ""
                        : "bg-gray-200 text-black"
                }`}
            >
                <p className="text-sm md:text-base">
                    {message?.message}
                </p>

                <p className="text-[10px] opacity-70 text-right mt-1">
                    {new Date(message.createdAt).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                    })}
                </p>
            </div>
        </div>
    );
};

export default Message;