import { useParams, Link } from "react-router-dom";
import { items } from "../data/items.js";

function ItemDetail() {
    const { id } = useParams();
    const item = items.find((i) => i.id === Number(id));

    if (!item) {
        return (
            <div className="detail">
                <h1>Place not found</h1>
                <p>There is no place with id "{id}".</p>
                <Link className="button" to="/items">Back to the list</Link>
            </div>
        );
    }

    return (
        <div className="detail">
            <h1>{item.name}</h1>
            <span className="badge">{item.category}</span>
            <p>{item.description}</p>
            <p><strong>From:</strong> {item.source}</p>
            <p><strong>Dream score:</strong> {item.dreamScore} / 10</p>
            <Link className="button" to="/items">Back to the list</Link>
        </div>
    );
}

export default ItemDetail;