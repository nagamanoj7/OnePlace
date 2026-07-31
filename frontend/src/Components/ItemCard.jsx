import { FaCheck, FaClock, FaPen } from "react-icons/fa";

function ItemCard({ item, onOpen, onEdit, onToggleStatus }) {
    function stopAndRun(event, callback) {
        event.stopPropagation();
        callback();
    }

    const title = item.title || "Untitled Item";

    return (
        <article
            className="item-row"
            onClick={onOpen}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    onOpen();
                }
            }}
        >
            <div className="item-main">
                <div className="item-avatar">
                    {title.charAt(0).toUpperCase()}
                </div>
                <div>
                    <h3>{title}</h3>
                    <p>{item.description || "No description added"}</p>
                </div>
            </div>

            <div className="item-column">
                <span className="column-label">Category</span>
                <strong>{item.category || "Not set"}</strong>
            </div>

            <div className="item-column">
                <span className="column-label">Module</span>
                <strong>{item.module || "Not set"}</strong>
            </div>

            <span
                className={`status-badge ${(
                    item.status || "Pending"
                ).toLowerCase()}`}
            >
                {item.status || "Pending"}
            </span>

            <div className="item-row-actions">
                <button
                    type="button"
                    className="status-button"
                    title="Change status"
                    onClick={(event) =>
                        stopAndRun(event, onToggleStatus)
                    }
                >
                    {item.status === "Completed" ? <FaClock /> : <FaCheck />}
                </button>
                <button
                    type="button"
                    className="edit-icon-button"
                    title="Edit item"
                    onClick={(event) => stopAndRun(event, onEdit)}
                >
                    <FaPen />
                </button>
            </div>
        </article>
    );
}

export default ItemCard;
