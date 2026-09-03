const API_URL = "https://oneplace-backend-2757.onrender.com/api/dashboard";
export async function getDashboard() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch dashboard.");
    }

    return response.json();
}