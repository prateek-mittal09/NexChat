import { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setOtherUsers } from "../redux/userSlice";
import { BASE_URL } from "..";

const useGetOtherUsers = () => {
    const dispatch = useDispatch();

    useEffect(() => {
        const fetchOtherUsers = async () => {
            try {
                const res = await axios.get(`${BASE_URL}/api/v1/user`, {
                    withCredentials: true,
                });

                console.log("=========== USERS API ===========");
                console.log("Status:", res.status);
                console.log("Response:", res.data);
                console.log("Length:", res.data?.length);
                console.log("=================================");

                dispatch(setOtherUsers(res.data));
            } catch (error) {
                console.log("=========== USERS API ERROR ===========");
                console.log("Status:", error.response?.status);
                console.log("Data:", error.response?.data);
                console.log(error);
                console.log("=======================================");
            }
        };

        fetchOtherUsers();
    }, [dispatch]);

    return null;
};

export default useGetOtherUsers;