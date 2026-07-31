import { FaPen, FaTimes } from "react-icons/fa";

function formatDate(dateValue) {
    if (!dateValue) {
        return "Not set";
    }

    return new Date(`${dateValue}T00:00:00`).toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });
}

function ItemDetails({ item, onClose, onEdit }) {
    return (
        <div className="modal-overlay" onMouseDown={onClose}>
            <div
                className="modal-box details-modal"
                onMouseDown={(event) => event.stopPropagation()}
            >
                <div className="modal-heading">
                    <div>
                        <p className="eyebrow">ITEM DETAILS</p>
                        <h2>{item.title || "Untitled Item"}</h2>
                    </div>
                    <button
                        type="button"
                        className="close-button"
                        onClick={onClose}
                        aria-label="Close"
                    >
                        <FaTimes />
                    </button>
                </div>

                <div className="details-grid">
                    <div>
                        <span>Category</span>
                        <strong>{item.category || "Not set"}</strong>
                    </div>
                    <div>
                        <span>Module</span>
                        <strong>{item.module || "Not set"}</strong>
                    </div>
                    <div>
                        <span>Due date</span>
                        <strong>{formatDate(item.dueDate)}</strong>
                    </div>
                    <div>
                        <span>Status</span>
                        <strong>{item.status || "Pending"}</strong>
                    </div>
                </div>

                <div className="details-description">
                    <span>Description</span>
                    <p>{item.description || "No description was added."}</p>
                </div>

                <div className="modal-actions details-actions">
                    <button
                        type="button"
                        className="secondary-button"
                        onClick={onClose}
                    >
                        Close
                    </button>
                    <button
                        type="button"
                        className="primary-button"
                        onClick={onEdit}
                    >
                        <FaPen />
                        Edit Item
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ItemDetails;
