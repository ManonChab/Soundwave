import Menu from "../../atoms/Navbar-Menu/Menu";
import Logo from "../../atoms/Logo/Logo";
import "./Navbar.css"

const Navbar = () => {
    return (
        <div className="Navbar">
            <Logo></Logo>
            <Menu></Menu>
        </div>
    )
}

export default Navbar