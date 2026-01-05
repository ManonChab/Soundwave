import facebook from "../../src/assets/facebook.svg"
import twitter from "../../src/assets/twitter.svg"
import "./Footer.css"

export const Footer = () => {
    return (
        <Footer className="Footer">
            <div className="box1">
                <p>About Us</p>
                <p>Contact</p>
            </div>
            <div className="box2">
                <img src="../../src/assets/twitter.svg">Twitter</img>
                <img src="../../src/assets/facebook.svg">Facebook</img>
            </div>
        </Footer>
    )
}