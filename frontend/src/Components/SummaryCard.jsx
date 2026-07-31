import { FaArrowUpRightFromSquare } from "react-icons/fa6";

function SummaryCard({ icon, value, title, description }) {
    return (
        <article className="summary-card">
            <div className="summary-card-top">
                <div className="summary-icon">{icon}</div>
                <FaArrowUpRightFromSquare className="summary-link-icon" />
            </div>
            <h2>{value}</h2>
            <h3>{title}</h3>
            <p>{description}</p>
        </article>
    );
}

export default SummaryCard;
