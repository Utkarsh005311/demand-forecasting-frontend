const API_URL =
    process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";

export interface ManualForecastInput {
    store: number;
    item: number;
    forecast_date: string;
    sales_lag_91: number;
    sales_lag_364: number;
}

export async function predictDemand(data: ManualForecastInput) {
    const response = await fetch(`${API_URL}/predict`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "Prediction failed");
    }

    return response.json();
}

export async function forecastCSV(file: File) {
    const formData = new FormData();
    formData.append("file", file);

    const response = await fetch(`${API_URL}/forecast-csv`, {
        method: "POST",
        body: formData,
    });

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.detail || "CSV forecasting failed");
    }

    return response.json();
}