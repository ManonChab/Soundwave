import microphone from "../../../src/assets/microphone.svg"
import albums from "../../../src/assets/albums.svg"
import more from "../../../src/assets/more.svg"
import "./DiscoverButtons.css"


export const DiscoverButtons = () => {
    return (
        <div className="DiscoverBtn">
            <button className="MicroBtn">
                <img src={microphone} className="Micro"></img>
                <p>Charts</p>
            </button>
            <button className="AlbumBtn"> 
                <img src={albums} className="Albums"></img>
                <p>Albums</p>
            </button>
            <button className="MoreBtn">
                <img src={more} className="More"></img>
                <p>More</p>
            </button>
        </div>
    )
}