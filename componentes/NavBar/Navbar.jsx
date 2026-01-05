import Menu from "../Navbar-Menu/Menu";
import Logo from "../Logo/Logo";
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