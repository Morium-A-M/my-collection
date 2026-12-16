import { Link } from "react-router-dom";

function ItemCard({ item }) {
    return (
        <div className="card">
            <h3>{item.name}</h3>
            <span className="badge">{item.category}</span>
            <p>From: {item.source}</p>
            <Link to={`/items/${item.id}`}>View details</Link>
        </div>
    );
}

export default ItemCard;