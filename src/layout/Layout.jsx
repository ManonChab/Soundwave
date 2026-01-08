import { Outlet } from "react-router";
import Navbar from "../../componentes/organisms/NavBar/Navbar";

export const Layout = () => {
    return (
        <>
            <nav><Navbar></Navbar></nav>
            <main><Outlet/></main>
        </>
    )
}