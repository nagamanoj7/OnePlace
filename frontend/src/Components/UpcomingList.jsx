import { FaCalendarDay } from "react-icons/fa";

function formatDate(dateValue) {
    if (!dateValue) {
        return "No date";
    }

    return new Date(`${dateValue}T00:00:00`).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric"
    });
}

function UpcomingList({ items }) {
    return (
        <section className="dashboard-panel">
            <div className="panel-heading">
                <h2>Upcoming Items</h2>
                <button type="button">View all</button>
            </div>

            {items.length > 0 ? (
                <div className="upcoming-list">
                    {items.map((item) => (
                        <div className="upcoming-item" key={item.id}>
                            <div className="upcoming-icon">
                                <FaCalendarDay />
                            </div>
                            <div className="upcoming-info">
                                <strong>{item.title}</strong>
                                <span>
                                    {item.category} · {item.module}
                                </span>
                            </div>
                            <span className="upcoming-date">
                                {formatDate(item.dueDate)}
                            </span>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="panel-empty">
                    <FaCalendarDay />
                    <p>No pending items</p>
                </div>
            )}
        </section>
    );
}

export default UpcomingList;
