import { useCallback, useEffect, useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";

import DashboardPage from "./pages/DashboardPage";
import CategoryPage from "./pages/CategoryPage";

import Sidebar from "./components/Sidebar";
import TopBar from "./components/TopBar";
import ItemForm from "./components/ItemForm";
import SettingsPage from "./components/SettingsPage";

import {
    createItem,
    deleteItem as deleteItemRequest,
    getItems,
    updateItem
} from "./services/api";

import { getDashboard } from "./services/dashboardService";

import pageConfig from "./constants/pageConfig";

const initialDashboard = {
    dueSoon: 0,
    trackedItems: 0,
    activeWarranties: 0,
    monthlySubscriptions: 0,
    lifeScore: 0
};

function App() {

    const [items, setItems] = useState([]);

    const [dashboard, setDashboard] = useState(initialDashboard);

    const [activePage, setActivePage] = useState("dashboard");

    const [searchTerm, setSearchTerm] = useState("");

    const [showForm, setShowForm] = useState(false);

    const [editingItem, setEditingItem] = useState(null);

    const [settings, setSettings] = useState({
        userName: "Naga Manoj",
        notifications: true,
        compactRows: false
    });

    const [isLoading, setIsLoading] = useState(true);

    const [apiError, setApiError] = useState("");

    const loadApplicationData = useCallback(async () => {

        try {

            setApiError("");

            const [itemsData, dashboardData] = await Promise.all([
                getItems(),
                getDashboard()
            ]);

            setItems(itemsData);
            setDashboard(dashboardData);

        } catch (error) {

            setApiError(
                `${error.message} Make sure the Spring Boot backend is running on port 8080.`
            );

        } finally {

            setIsLoading(false);

        }

    }, []);

    useEffect(() => {

        loadApplicationData();

    }, [loadApplicationData]);

    function navigate(page) {

    setActivePage(page);
    setSearchTerm("");

}

function openAddForm() {

    setEditingItem(null);
    setShowForm(true);

}

function openEditForm(item) {

    setEditingItem(item);
    setShowForm(true);

}

function closeForm() {

    setEditingItem(null);
    setShowForm(false);

}

async function saveItem(formData) {

    try {

        setApiError("");

        if (editingItem) {

            await updateItem(editingItem.id, formData);

        } else {

            await createItem(formData);

        }

        await loadApplicationData();

        closeForm();

    } catch (error) {

        setApiError(error.message);

    }

}

async function deleteItem(id) {

    const confirmed = window.confirm(
        "Delete this item?"
    );

    if (!confirmed) {
        return;
    }

    try {

        setApiError("");

        await deleteItemRequest(id);

        await loadApplicationData();

        closeForm();

    } catch (error) {

        setApiError(error.message);

    }

}

const currentPage = pageConfig[activePage];

const pageItems = currentPage.category
    ? items.filter(
          (item) => item.category === currentPage.category
      )
    : items;

const searchValue = searchTerm
    .trim()
    .toLowerCase();

const filteredItems = pageItems.filter((item) =>

    [
        item.title,
        item.category,
        item.module,
        item.status,
        item.description
    ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(searchValue)

    );

    const firstName = 
        settings.userName
            .trim()
            .split(" ")
            .slice(-1)[0];

    return (
    <div
        className={`app-layout ${
            settings.compactRows ? "compact-mode" : ""
        }`}
    >
        <Sidebar
            activePage={activePage}
            onNavigate={navigate}
            userName={settings.userName}
        />

        <main className="main-content">

            <TopBar
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                onAdd={openAddForm}
                pageTitle={currentPage.title}
            />

            <div className="page-content">

                <section className="hero-section">

                    <div>

                        <p className="section-label">
                            {currentPage.label}
                        </p>

                        <h1>
                            {activePage === "dashboard"
                                ? `Welcome back, ${firstName}`
                                : currentPage.heading}
                        </h1>

                        <p className="hero-text">
                            {currentPage.description}
                        </p>

                    </div>

                    {activePage !== "settings" && (

                        <div className="date-pill">

                            <FaCalendarAlt />

                            <span>
                                {new Date().toLocaleDateString(
                                    "en-US",
                                    {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric"
                                    }
                                )}
                            </span>

                        </div>

                    )}

                </section>

                {apiError && (
                    <p className="form-error">
                        {apiError}
                    </p>
                )}

                {isLoading && (
                    <p className="empty-message">
                        Loading items...
                    </p>
                )}

                {!isLoading &&
                    activePage === "dashboard" && (

                    <DashboardPage
                        dashboard={dashboard}
                        items={items}
                        filteredItems={filteredItems}
                        onEdit={openEditForm}
                        onDelete={deleteItem}
                    />

                )}

                {!isLoading &&
                    activePage !== "dashboard" &&
                    activePage !== "settings" && (

                    <CategoryPage
                        currentPage={currentPage}
                        filteredItems={filteredItems}
                        onAdd={openAddForm}
                        onEdit={openEditForm}
                        onDelete={deleteItem}
                    />

                )}

                {activePage === "settings" && (

                    <SettingsPage
                        settings={settings}
                        onChange={setSettings}
                    />

                )}

            </div>

        </main>

        {showForm && (

            <ItemForm
                item={editingItem}
                defaultCategory={currentPage.category}
                onClose={closeForm}
                onSave={saveItem}
                onDelete={deleteItem}
            />

        )}

    </div>
);

}

export default App;