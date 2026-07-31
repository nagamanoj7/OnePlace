function StatCard({ icon, value, title, description }) {
    return (
        <article className="stat-card">
            <div className="stat-card-header">
                <div className="stat-icon">{icon}</div>
                <span className="stat-arrow">↗</span>
            </div>
            <h2>{value}</h2>
            <h3>{title}</h3>
            <p>{description}</p>
        </article>
    );
}

export default StatCard;
