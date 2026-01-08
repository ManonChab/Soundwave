import "./Footer.css"
import { FooterInfo } from "../../atoms/Footer-info/Footer-info"
import { FooterSocials } from "../../atoms/Footer-socials/Footer-socials"

export const Footer = () => {
    return (
        <div className="Footer">
            <FooterInfo></FooterInfo>
            <FooterSocials></FooterSocials>
        </div>

        
    )
}