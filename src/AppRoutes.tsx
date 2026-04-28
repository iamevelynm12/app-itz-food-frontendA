import { Navigate, Route, Routes } from "react-router";
import Layouts from "./layouts/Layouts";
import HomePage from "./pages/HomePage";
import AuthCallBackPage from "./pages/AuthCallBackPage";
import { QueryClientProvider } from "@tanstack/react-query";
import queryClient from "./api/queryClient";

const AppRoutes = () =>{
    return(
        <QueryClientProvider client={queryClient}>
        <Routes>
            <Route path="/" element={
                                 <Layouts>
                                    <HomePage/> 
                                </Layouts>
                            }/>
            <Route path='/auth-callback' element={<AuthCallBackPage/>}/>
            <Route path="/user-profile" element={<span>User Profile Page</span>}/>
            <Route path="*" element={<Navigate to="/"/>}/> 
        </Routes>
        </QueryClientProvider>
    )//todo lo que no conozca se regresa a home con la ultima ruta
};// fin approutes

export default AppRoutes;
