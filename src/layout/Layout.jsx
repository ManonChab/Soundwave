import { Outlet } from "react-router";
import Navbar from "../../componentes/NavBar/Navbar";

export const Layout = () => {
    return (
        <>
            <Navbar></Navbar>
            <main><Outlet/></main>
        </>
    )
}