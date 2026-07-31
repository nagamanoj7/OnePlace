import { FaBell, FaPlus, FaSearch } from "react-icons/fa";

function TopBar({ searchTerm, setSearchTerm, onAdd, pageTitle }) {
    return (
        <header className="topbar">
            <div className="topbar-search">
                <FaSearch />
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder={`Search ${pageTitle.toLowerCase()}...`}
                    aria-label="Search items"
                />
            </div>

            <div className="topbar-actions">
                <button type="button" className="icon-button" aria-label="Notifications">
                    <FaBell />
                </button>

                <button type="button" className="add-button" onClick={onAdd}>
                    <FaPlus />
                    Add Item
                </button>
            </div>
        </header>
    );
}

export default TopBar;
