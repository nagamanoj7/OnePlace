function UpcomingPanel({ items, onEdit }) {
    const upcomingItems = [...items]
        .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
        .slice(0, 5);

    return (
        <section className="panel upcoming-panel">
            <div className="panel-header">
                <div>
                    <p className="section-label">NEXT UP</p>
                    <h2>Upcoming deadlines</h2>
                </div>
            </div>

            <div className="upcoming-list">
                {upcomingItems.length > 0 ? (
                    upcomingItems.map((item) => (
                        <button
                            type="button"
                            className="upcoming-row"
                            key={item.id}
                            onClick={() => onEdit(item)}
                        >
                            <div className="upcoming-icon">{item.icon || "📌"}</div>
                            <div className="upcoming-info">
                                <strong>{item.title}</strong>
                                <span>{item.category} · {item.dueDate}</span>
                            </div>
                            <span className="days-left">{item.status}</span>
                        </button>
                    ))
                ) : (
                    <p className="empty-message">No upcoming items found.</p>
                )}
            </div>
        </section>
    );
}

export default UpcomingPanel;
