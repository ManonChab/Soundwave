import React from "react"
import "../styles/Discover.css"
import { DiscoverTitle } from "../../componentes/Discover-Title/DiscoverTitle"
import { DiscoverPhotos } from "../../componentes/Discover-Photos/DiscoverPhotos"
import { Footer } from "../../componentes/Footer/Footer"

const Discover = () => {
    return (
        <div className="discover-background">
            <main className="DiscoverMain">
                <DiscoverTitle></DiscoverTitle>
                <DiscoverPhotos></DiscoverPhotos>
            </main>
        </div>
    )
}

export default Discover