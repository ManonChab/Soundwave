import "./Form.css"

export const JoinForm = () => {
    return (
        <div>
            <form className="JoinForm">
                <label for="name">Name:</label>
                <input type="text" id="name" name="name"></input>
                <label for="email">Email:</label>
                <input type="text" id="email" name="email"></input>
                <label for="password">Password:</label>
                <input type="text" id="password" name="password"></input>
                <input type="submit" value="Join Now" className="JoinButton"></input>
            </form>
        </div>
    )}