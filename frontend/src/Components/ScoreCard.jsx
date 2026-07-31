function ScoreCard({ score, completed, pending }) {
    let message = "Keep going";

    if (score >= 80) {
        message = "Excellent work";
    } else if (score >= 50) {
        message = "Good progress";
    }

    return (
        <section className="dashboard-panel">
            <div className="panel-heading">
                <h2>Organization Score</h2>
            </div>

            <div className="score-content">
                <div className="score-circle">
                    <span>{score}%</span>
                    <small>complete</small>
                </div>
                <div className="score-message">
                    <h3>{message}</h3>
                    <p>
                        Complete pending items to improve your organization
                        score.
                    </p>
                </div>
            </div>

            <div className="score-progress">
                <div
                    className="score-progress-fill"
                    style={{ width: `${score}%` }}
                />
            </div>

            <div className="score-stats">
                <div>
                    <strong>{completed}</strong>
                    <span>Completed</span>
                </div>
                <div>
                    <strong>{pending}</strong>
                    <span>Pending</span>
                </div>
            </div>
        </section>
    );
}

export default ScoreCard;
