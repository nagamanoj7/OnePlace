import { FaPen, FaTrash } from "react-icons/fa";

function ItemTable({ items, onEdit, onDelete, emptyText = "No items found." }) {
    if (items.length === 0) {
        return <div className="empty-state"><p>{emptyText}</p></div>;
    }

    return (
        <div className="items-table">
            {items.map((item) => (
                <div className="table-row" key={item.id}>
                    <div className="item-name-cell">
                        <div className="small-item-icon">{item.icon || "📌"}</div>
                        <div>
                            <strong>{item.title}</strong>
                            <span>{item.category}</span>
                        </div>
                    </div>

                    <div>
                        <strong>{item.module}</strong>
                        <span>Module</span>
                    </div>

                    <div>
                        <strong>{item.dueDate || "No date"}</strong>
                        <span>Due date</span>
                    </div>

                    <span className={`status-chip ${item.status.toLowerCase().replaceAll(" ", "-")}`}>
                        {item.status}
                    </span>

                    <div className="row-actions">
                        <button
                            type="button"
                            className="row-icon-button"
                            onClick={() => onEdit(item)}
                            aria-label={`Edit ${item.title}`}
                            title="Edit item"
                        >
                            <FaPen />
                        </button>
                        <button
                            type="button"
                            className="row-icon-button delete-icon-button"
                            onClick={() => onDelete(item.id)}
                            aria-label={`Delete ${item.title}`}
                            title="Delete item"
                        >
                            <FaTrash />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default ItemTable;
