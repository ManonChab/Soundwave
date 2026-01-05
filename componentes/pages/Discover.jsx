import React from "react"
import "../pages/styles/Discover.css"
import { DiscoverTitle } from "../organisms/Discover-Title/DiscoverTitle"
import { DiscoverPhotos } from "../atoms/Discover-Photos/DiscoverPhotos"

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