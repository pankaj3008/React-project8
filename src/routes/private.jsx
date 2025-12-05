import { useContext } from "react";
import { Navigate } from "react-router-dom";

import { PrivateRoutes } from "./privateRoutes";


export function Private({children}){
    let {user} = useContext(PrivateRoutes)
    console.log(user,"user in private routes")
    return user ? children : <Navigate to="/"/>
}