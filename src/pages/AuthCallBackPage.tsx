import { usecreateUser } from "@/api/UserApi";
import { useAuth0 } from "@auth0/auth0-react";
import {useEffect, useRef} from "react";
import { useNavigate } from "react-router";


export default function AuthCallBackPage() {
    const navigate =useNavigate();
    const { user } =useAuth0();
    const createUserRequest = usecreateUser();

    const hasCreatedUser = useRef(false)

    useEffect( ()=>{
        if (user?.sub && user?.email){
            createUserRequest.mutate({auth0Id:user.sub, email: user.email});
            hasCreatedUser.current = true;
        }
        navigate('/');

    }, [])
    return (
        <div>Loading</div>
    )
}