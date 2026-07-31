import { useEffect, useState } from "react";
import { FaTimes } from "react-icons/fa";

const emptyForm = {
    title: "",
    category: "Reminder",
    module: "General",
    amount: "",
    dueDate: "",
    status: "Active",
    icon: "📌",
    notes: ""
};

function ItemForm({ item, defaultCategory, onClose, onSave, onDelete }) {
    const [formData, setFormData] = useState(emptyForm);
    const [error, setError] = useState("");

    useEffect(() => {
        if (item) {
            setFormData(item);
        } else {
            setFormData({
                ...emptyForm,
                category: defaultCategory || "Reminder"
            });
        }
    }, [item, defaultCategory]);

    function handleChange(event) {
        const { name, value } = event.target;
        setFormData((current) => ({ ...current, [name]: value }));
    }

    function handleSubmit(event) {
        event.preventDefault();

        if (!formData.title.trim() || !formData.module.trim()) {
            setError("Title and module are required.");
            return;
        }

        onSave({
            ...formData,
            title: formData.title.trim(),
            module: formData.module.trim(),
            notes: formData.notes.trim()
        });
    }

    return (
        <div className="modal-overlay" onMouseDown={onClose}>
            <div className="modal-box" onMouseDown={(event) => event.stopPropagation()}>
                <div className="modal-header">
                    <div>
                        <p className="section-label">{item ? "UPDATE RECORD" : "NEW RECORD"}</p>
                        <h2>{item ? "Edit item" : "Add item"}</h2>
                    </div>
                    <button type="button" className="close-button" onClick={onClose} aria-label="Close">
                        <FaTimes />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-grid">
                        <div className="form-group full-width">
                            <label htmlFor="title">Title *</label>
                            <input id="title" name="title" value={formData.title} onChange={handleChange} placeholder="Enter item title" />
                        </div>

                        <div className="form-group">
                            <label htmlFor="category">Category</label>
                            <select id="category" name="category" value={formData.category} onChange={handleChange}>
                                <option>Reminder</option>
                                <option>Document</option>
                                <option>Subscription</option>
                                <option>Warranty</option>
                                <option>Vehicle</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="module">Module *</label>
                            <input id="module" name="module" value={formData.module} onChange={handleChange} placeholder="Example: Entertainment" />
                        </div>

                        <div className="form-group">
                            <label htmlFor="amount">Amount</label>
                            <input id="amount" name="amount" type="number" min="0" step="0.01" value={formData.amount} onChange={handleChange} placeholder="0.00" />
                        </div>

                        <div className="form-group">
                            <label htmlFor="dueDate">Due date</label>
                            <input id="dueDate" name="dueDate" type="date" value={formData.dueDate} onChange={handleChange} />
                        </div>

                        <div className="form-group">
                            <label htmlFor="status">Status</label>
                            <select id="status" name="status" value={formData.status} onChange={handleChange}>
                                <option>Active</option>
                                <option>Due Soon</option>
                                <option>Completed</option>
                                <option>Expired</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label htmlFor="icon">Icon</label>
                            <select id="icon" name="icon" value={formData.icon} onChange={handleChange}>
                                <option>📌</option>
                                <option>🔔</option>
                                <option>📄</option>
                                <option>💳</option>
                                <option>🛡️</option>
                                <option>🚗</option>
                            </select>
                        </div>

                        <div className="form-group full-width">
                            <label htmlFor="notes">Notes</label>
                            <textarea id="notes" name="notes" value={formData.notes || ""} onChange={handleChange} placeholder="Add optional notes" />
                        </div>
                    </div>

                    {error && <p className="form-error">{error}</p>}

                    <div className="modal-actions split-actions">
                        <div>
                            {item && (
                                <button type="button" className="delete-button" onClick={() => onDelete(item.id)}>
                                    Delete
                                </button>
                            )}
                        </div>
                        <div className="right-modal-actions">
                            <button type="button" className="cancel-button" onClick={onClose}>Cancel</button>
                            <button type="submit" className="save-button">{item ? "Save Changes" : "Save Item"}</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default ItemForm;
