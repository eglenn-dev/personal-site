export interface Weather {
    temperature: number;
    description: string;
    place: string;
}

export async function getWeather(): Promise<Weather | null> {
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${process.env.WEATHER_LAT}&lon=${process.env.WEATHER_LONG}&appid=${process.env.OPEN_WEATHER_API_KEY}&units=imperial`;

    try {
        const response = await fetch(apiUrl, { next: { revalidate: 900 } });
        if (!response.ok) return null;

        const { main, weather, name } = await response.json();
        return {
            temperature: Math.round(main.temp),
            description: weather[0].description,
            place: name,
        };
    } catch (error) {
        console.error("Failed to fetch weather data:", error);
        return null;
    }
}
