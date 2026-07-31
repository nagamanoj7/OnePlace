import ItemTable from "../components/ItemTable";

function CategoryPage({
    currentPage,
    filteredItems,
    onAdd,
    onEdit,
    onDelete
}) {

    return (

        <section className="quick-list-section module-page-card">

            <div className="section-title-row module-title-row">

                <div>

                    <p className="section-label">
                        {currentPage.label}
                    </p>

                    <h2>{currentPage.title}</h2>

                    <p className="module-description">
                        {filteredItems.length} item
                        {filteredItems.length === 1 ? "" : "s"}
                        {" "}in this section
                    </p>

                </div>

                <button
                    className="secondary-add-button"
                    onClick={onAdd}
                >
                    + Add {currentPage.title.slice(0, -1) || "Item"}
                </button>

            </div>

            <ItemTable
                items={filteredItems}
                onEdit={onEdit}
                onDelete={onDelete}
                emptyText={`No ${currentPage.title.toLowerCase()} found.`}
            />

        </section>

    );
}

export default CategoryPage;