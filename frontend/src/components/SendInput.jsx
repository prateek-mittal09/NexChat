import React, { useState, useRef, useEffect } from "react";
import { IoSend } from "react-icons/io5";
import { BsEmojiSmile } from "react-icons/bs";
import EmojiPicker from "emoji-picker-react";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setMessages } from "../redux/messageSlice";
import { BASE_URL } from "..";

const SendInput = () => {
    const [message, setMessage] = useState("");
    const [showEmojiPicker, setShowEmojiPicker] = useState(false);

    const pickerRef = useRef(null);
    const emojiButtonRef = useRef(null);

    const dispatch = useDispatch();
    const { selectedUser } = useSelector((store) => store.user);
    const { messages } = useSelector((store) => store.message);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                pickerRef.current &&
                !pickerRef.current.contains(event.target) &&
                emojiButtonRef.current &&
                !emojiButtonRef.current.contains(event.target)
            ) {
                setShowEmojiPicker(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const onEmojiClick = (emojiData) => {
        setMessage((prev) => prev + emojiData.emoji);
        setShowEmojiPicker(false);
    };

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        if (!message.trim()) return;

        try {
            const res = await axios.post(
                `${BASE_URL}/api/v1/message/send/${selectedUser?._id}`,
                { message },
                {
                    headers: {
                        "Content-Type": "application/json",
                    },
                    withCredentials: true,
                }
            );

            dispatch(setMessages([...(messages || []), res.data.newMessage]));
            setMessage("");
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <form
            onSubmit={onSubmitHandler}
            className="px-2 md:px-4 py-2 border-t border-zinc-700"
        >
            <div className="relative w-full">

                {showEmojiPicker && (
                    <div
                        ref={pickerRef}
                        className="absolute bottom-14 left-0 z-50 scale-75 md:scale-100 origin-bottom-left"
                    >
                        <EmojiPicker
                            onEmojiClick={onEmojiClick}
                            theme="dark"
                            lazyLoadEmojis
                        />
                    </div>
                )}

                <button
                    ref={emojiButtonRef}
                    type="button"
                    onClick={() => setShowEmojiPicker((prev) => !prev)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-xl text-gray-300 hover:text-yellow-400"
                >
                    <BsEmojiSmile />
                </button>

                <input
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    type="text"
                    placeholder="Type a message..."
                    className="w-full border text-sm rounded-full py-3 pl-11 pr-12 border-zinc-500 bg-gray-600 text-white focus:outline-none"
                />

                <button
                    type="submit"
                    className="absolute inset-y-0 right-0 flex items-center pr-4 text-white hover:text-blue-400"
                >
                    <IoSend size={22} />
                </button>

            </div>
        </form>
    );
};

export default SendInput;