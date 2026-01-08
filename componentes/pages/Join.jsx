import React from "react";
import "./styles/Join.css"
import { JoinTitle } from "../atoms/Join-Title/Join-Title";
import { JoinForm } from "../molecules/Form/Form";
import {Footer} from "../organisms/Footer/Footer"
import {Circles} from "../molecules/Circles/Circles"

const Join = () => {
    return (
        <div className="JoinBackground">
            <Circles></Circles>
            <main className="JoinMain">
                <JoinTitle/>
                <JoinForm/>
            </main>
            <Footer></Footer>
        </div>
    )
}

export default Join