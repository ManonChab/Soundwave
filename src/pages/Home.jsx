import "../styles/Home.css"
import Title from "../../componentes/Title/Title.jsx"
import Woman from "../../componentes/Woman/Woman.jsx";
import Circles from "../../componentes/Circles/Circles.jsx";

const Home = () => {
    return (
        <>
            <div className="home-background" >
                <Circles></Circles>
                <div className="main-info">
                    <Title id=" title"></Title>
                    <Woman></Woman>
                </div>
            </div>
        </>
    )
}

export default Home;