const API_URL = "http://localhost:8080/api/dashboard";

export async function getDashboard() {

    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch dashboard.");
    }

    return response.json();
}