const API_URL = "https://oneplace-backend-production.up.railway.app/api/items";

const categoryIcons = {
    Reminder: "🔔",
    Document: "📄",
    Subscription: "💳",
    Warranty: "🛡️",
    Vehicle: "🚗"
};

function normalizeItem(item) {
    return {
        ...item,
        amount: Number(item.amount || 0),
        notes: item.description || "",
        icon: categoryIcons[item.category] || "📌"
    };
}

function toRequestBody(item) {
    return {
        title: item.title,
        category: item.category,
        module: item.module,
        amount: item.amount === "" ? 0 : Number(item.amount || 0),
        dueDate: item.dueDate || null,
        status: item.status,
        description: item.notes || ""
    };
}

async function request(url, options = {}) {
    const response = await fetch(url, {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...options.headers
        }
    });

    if (!response.ok) {
        let message = "Something went wrong while contacting the server.";

        try {
            const error = await response.json();
            message = error.message || message;

            if (error.validationErrors) {
                message = Object.values(error.validationErrors).join(" ");
            }
        } catch {
            // Keep the default message when the server does not return JSON.
        }

        throw new Error(message);
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

export async function getItems() {
    const items = await request(API_URL);
    return items.map(normalizeItem);
}

export async function createItem(item) {
    const createdItem = await request(API_URL, {
        method: "POST",
        body: JSON.stringify(toRequestBody(item))
    });

    return normalizeItem(createdItem);
}

export async function updateItem(id, item) {
    const updatedItem = await request(`${API_URL}/${id}`, {
        method: "PUT",
        body: JSON.stringify(toRequestBody(item))
    });

    return normalizeItem(updatedItem);
}

export async function deleteItem(id) {
    return request(`${API_URL}/${id}`, { method: "DELETE" });
}

export async function updateItemStatus(id, status) {
    const updatedItem = await request(`${API_URL}/${id}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status })
    });

    return normalizeItem(updatedItem);
}
