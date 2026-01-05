import { createBrowserRouter } from "react-router";
import Home from "../../componentes/pages/Home"
import Discover from "../../componentes/pages/Discover";
import Join from "../../componentes/pages/Join";
import { Layout } from "../layout/Layout";


export const router = createBrowserRouter ([
    {
        path: "/",
        Component: Layout,
        children: [
            {
                index : true,
                Component: Home
            },
            {
                path: "/discover", 
                Component: Discover
            },
            {
                path: "/join", 
                Component: Join
            }
        ]
    }   
])