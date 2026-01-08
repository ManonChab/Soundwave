import "../pages/styles/Home.css"
import Title from "../organisms/Title/Title.jsx"
import Woman from "../atoms/Woman/Woman.jsx";
import {Circles} from "../molecules/Circles/Circles.jsx";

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