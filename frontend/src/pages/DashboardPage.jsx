import {
    FaBoxOpen,
    FaCalendarAlt,
    FaDollarSign,
    FaShieldAlt
} from "react-icons/fa";

import SummaryCard from "../components/SummaryCard";
import UpcomingPanel from "../components/UpcomingPanel";
import ScorePanel from "../components/ScorePanel";
import ItemTable from "../components/ItemTable";

function DashboardPage({
    dashboard,
    items,
    filteredItems,
    onEdit,
    onDelete
}) {

    return (
        <>
            <section className="summary-grid">

                <SummaryCard
                    icon={<FaCalendarAlt />}
                    value={dashboard.dueSoon}
                    title="Due Soon"
                    description="Items requiring attention"
                />

                <SummaryCard
                    icon={<FaDollarSign />}
                    value={`$${Number(
                        dashboard.monthlySubscriptions || 0
                    ).toFixed(0)}`}
                    title="Monthly Subscriptions"
                    description="Estimated recurring"
                />

                <SummaryCard
                    icon={<FaShieldAlt />}
                    value={dashboard.activeWarranties}
                    title="Active Warranties"
                    description="Currently protected"
                />

                <SummaryCard
                    icon={<FaBoxOpen />}
                    value={dashboard.trackedItems}
                    title="Tracked Items"
                    description="Across all modules"
                />

            </section>

            <section className="dashboard-grid">

                <UpcomingPanel
                    items={filteredItems}
                    onEdit={onEdit}
                />

                <ScorePanel
                    score={dashboard.lifeScore}
                    dueSoon={dashboard.dueSoon}
                    totalItems={dashboard.trackedItems}
                    overdueCount={0}
                />

            </section>

            <section className="quick-list-section">

                <div className="section-title-row">

                    <div>

                        <p className="section-label">
                            RECENT ACTIVITY
                        </p>

                        <h2>All Tracked Items</h2>

                    </div>

                </div>

                <ItemTable
                    items={filteredItems}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    emptyText="No tracked items match your search."
                />

            </section>

        </>
    );
}

export default DashboardPage;