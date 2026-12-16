import { Link } from "react-router-dom";
import { items } from "../data/items.js";

function Home() {
    return (
        <div className="hero">
            <h1>Passport to Nowhere</h1>
            <p>Welcome! My atlas has {items.length} imaginary places from movies and shows.</p>
            <Link className="button" to="/items">Explore the places</Link>
        </div>
    );
}

export default Home;