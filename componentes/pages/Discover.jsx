import React from "react"
import "../pages/styles/Discover.css"
import { DiscoverTitle } from "../molecules/Discover-Title/DiscoverTitle"
import { DiscoverPhotos } from "../atoms/Discover-Photos/DiscoverPhotos"
import { Footer } from "../organisms/Footer/Footer"

const Discover = () => {
    return (
        <>
        <div className="DiscoverBackground">
            <main className="DiscoverMain">
                <DiscoverTitle></DiscoverTitle>
                <DiscoverPhotos></DiscoverPhotos>
            </main>
        </div>
        <Footer></Footer>
        </>
    )
}

export default Discover