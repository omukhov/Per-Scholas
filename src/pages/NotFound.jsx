
import { Link } from "react-router";
import "../styles/notfound.css"

/* Step 5: File-Based Assignment & Component Collaboration - Pages: NotFound.jsx	Fallback 404 error page. Contains a link to return to Home.jsx. */

function NotFound() {

    return (

        <div className="not-found">

            <h1>404 - Page Not Found</h1>
            <p>The page you are looking for does not exist or has been moved.</p>
            <Link to="/">Return to Home</Link>

        </div>

    )

}

export default NotFound;