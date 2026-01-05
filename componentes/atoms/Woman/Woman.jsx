import img from "../../../src/assets/landing-page-girl.png"
import "./woman.css"

const Woman = () => {
    return (
        <div className="box">
            <img src={img} alt="woman enjoying music" className="woman"/>
        </div>
    )
}

export default Woman;