import { useState } from "react";
import { link } from "react-router";

function Nav() {

    const [darkMode, setDarkMode] = useState(false);

    return (

        <nav className="nav">

            <Link to="/">Home</Link>
            <Link to="/favorites">Favorites</Link>

            <button onClick={() => setDarkMode(!darkMode)}>

                {darkMode ? "Light Mode" : "Dark Mode" }

            </button>

        </nav>

    )

}

export default Nav;