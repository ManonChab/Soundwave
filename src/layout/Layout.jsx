import { Outlet } from "react-router";
import Navbar from "../../componentes/organisms/NavBar/Navbar";

export const Layout = () => {
    return (
        <>
            <Navbar></Navbar>
            <main><Outlet/></main>
        </>
    )
}