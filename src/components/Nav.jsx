import { link } from "react-router";
import { useTheme } from "./ThemeContext"

/* Step 5: File-Based Assignment & Component Collaboration - Components: Nav.jsx	Site navigation. Contains a button for switching from light to dark mode with ThemeContext. */

function Nav() {

    const { theme, toggleTheme } = useTheme();

    return (

        <nav className="nav">

            <Link to="/">Home</Link>
            <Link to="/favorites">Favorites</Link>

            <button onClick={toggleTheme}>

                {theme === "light" ? "Dark Mode" : "Light Mode"}

            </button>
            
        </nav>

    )

}

export default Nav;