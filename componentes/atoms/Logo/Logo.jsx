import logo from "../../../src/assets/logo.png"
import "./logo.css"

const Logo = () => {
    return(
    <div className="logo">
        <a href="/" ><img src={logo} alt="Soundwave logo" /></a>
        <p className="soundwave"> <a href="/">Soundwave</a></p>
    </div>
    )
}

export default Logo;