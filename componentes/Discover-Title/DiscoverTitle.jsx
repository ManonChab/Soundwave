import { DiscoverButtons } from "../Discover-Buttons/DiscoverButtons.jsx"
import "../Discover-Title/DiscoverTitle.css"

export const DiscoverTitle = () => {
    return (
        <div className="discover-main-info">  
            <p className="discover-title">Discover new music</p>
            <DiscoverButtons></DiscoverButtons>
            <p className="discover-catchphrase">By joining you can benefit by listening to the latest albums relaeased.</p>
        </div>
    )
}