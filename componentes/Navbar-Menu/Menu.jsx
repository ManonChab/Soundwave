import "./Menu.css"

const Menu = () => {
    return (
        <div className="buttons">
            <p id="discover">
                <a className="discover-btn" href="/discover">Discover</a>
            </p>
            <p id="join">
                <a className="join-btn" href="/join">Join</a>
            </p>
        </div>
    )
}

export default Menu ;