import {
    FaBell,
    FaCar,
    FaChartBar,
    FaCog,
    FaCreditCard,
    FaFileAlt,
    FaShieldAlt
} from "react-icons/fa";

const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: <FaChartBar /> },
    { id: "reminders", label: "Reminders", icon: <FaBell /> },
    { id: "documents", label: "Documents", icon: <FaFileAlt /> },
    { id: "subscriptions", label: "Subscriptions", icon: <FaCreditCard /> },
    { id: "warranties", label: "Warranties", icon: <FaShieldAlt /> },
    { id: "vehicle", label: "Vehicle", icon: <FaCar /> },
    { id: "settings", label: "Settings", icon: <FaCog /> }
];

function Sidebar({ activePage, onNavigate, userName }) {
    return (
        <aside className="sidebar">
            <div className="brand-section">
                <div className="brand-icon">O</div>
                <div>
                    <h2>OnePlace</h2>
                    <p>Personal command center</p>
                </div>
            </div>

            <nav className="sidebar-menu" aria-label="Main navigation">
                {menuItems.map((item) => (
                    <button
                        type="button"
                        key={item.id}
                        className={`menu-item ${activePage === item.id ? "active" : ""}`}
                        onClick={() => onNavigate(item.id)}
                    >
                        {item.icon}
                        <span>{item.label}</span>
                    </button>
                ))}
            </nav>

            <div className="sidebar-footer">
                <div className="user-card">
                    <div className="user-avatar">
                        {userName
                            .split(" ")
                            .map((part) => part.charAt(0))
                            .slice(0, 2)
                            .join("")}
                    </div>
                    <div>
                        <strong>{userName}</strong>
                        <span>Free workspace</span>
                    </div>
                </div>

                <div className="weather-row">
                    <span className="weather-icon">☀️</span>
                    <div>
                        <strong>98°F</strong>
                        <span>Sunny</span>
                    </div>
                </div>
            </div>
        </aside>
    );
}

export default Sidebar;
