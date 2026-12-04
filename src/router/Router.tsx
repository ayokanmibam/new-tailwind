import { createBrowserRouter } from "react-router-dom";
import { HomeLayout } from "../PageLayout/HomeLayout";
import { Home } from "../pages/Home";




export const elements = createBrowserRouter([
    {path: "/", 
        element: <HomeLayout />, 
        children: [
        { 
            index: true, 
            element: <Home /> 
        }
    ]}
]);