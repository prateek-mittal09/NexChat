import React, { useEffect } from 'react';
import Sidebar from './Sidebar';
import MessageContainer from './MessageContainer';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
    const { authUser, selectedUser } = useSelector((store) => store.user);
    const navigate = useNavigate();

    useEffect(() => {
        if (!authUser) {
            navigate("/login");
        }
    }, [authUser, navigate]);

    return (
        <div className="w-full h-screen md:p-4 flex items-center justify-center">

            <div className="w-full h-full md:h-[550px] md:w-auto flex rounded-none md:rounded-lg overflow-hidden bg-gray-400 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0">

                {/* Mobile Sidebar */}
                <div className={`${selectedUser ? "hidden" : "block"} md:block w-full md:w-auto`}>
                    <Sidebar />
                </div>

                {/* Mobile Chat */}
                <div className={`${selectedUser ? "block" : "hidden"} md:block flex-1`}>
                    <MessageContainer />
                </div>

            </div>

        </div>
    );
};

export default HomePage;