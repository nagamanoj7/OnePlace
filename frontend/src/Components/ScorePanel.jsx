function ScorePanel({ score, dueSoon, totalItems, overdueCount }) {
    return (
        <section className="panel score-panel">
            <p className="section-label">LIFE ADMIN SCORE</p>

            <div className="score-heading">
                <div>
                    <h2>{score >= 80 ? "You're in good shape" : "A few items need attention"}</h2>
                    <p>You have {dueSoon} items requiring attention soon.</p>
                </div>
                <strong>{score}</strong>
            </div>

            <div className="score-track">
                <div className="score-fill" style={{ width: `${score}%` }} />
            </div>

            <div className="score-numbers">
                <div><strong>{totalItems}</strong><span>Tracked</span></div>
                <div><strong>{overdueCount}</strong><span>Overdue</span></div>
                <div><strong>{dueSoon}</strong><span>Due soon</span></div>
            </div>
        </section>
    );
}

export default ScorePanel;
