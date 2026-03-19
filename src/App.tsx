import * as React from "react";
import {useState} from "react";
import SearchBar from "./components/SearchBar.tsx";
import WeatherCard from "./components/WeatherCard.tsx";
import WeatherDetails from "./components/WeatherDetails.tsx";
import Forecast from "./components/Forecast.tsx";
import {FORECAST_URL, GEO_URL, WEATHER_URL, weatherKey} from "./constants";

const App = () => {
    const [search, setSearch] = useState<string>("");
    const [weather, setWeather] = useState<any>(null);
    const [forecast, setForecast] = useState<any>(null);
    const [error, setError] = useState<string>("");
    const [suggestions, setSuggestions] = useState<{name: string, country: string, lat: number, lon: number}[]>([]);

    const fetchWeather = async (lat: number, lon: number) => {
        try {
            const [weatherData, forecastData] = await Promise.all([
                (await fetch(`${WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${weatherKey}&units=metric`)).json(),
                (await fetch(`${FORECAST_URL}?lat=${lat}&lon=${lon}&appid=${weatherKey}&units=metric`)).json(),
            ]);
            setWeather(weatherData);
            setForecast(forecastData.list);
            setError('');
        } catch {
            setError('Something went wrong.');
        }
    }

    const fetchCoordinates = async (city: string) => {
        return await (await fetch(
            `${GEO_URL}?q=${city}&limit=5&appid=${weatherKey}`
        )).json();
    }

    const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const {value} = event.target;
        setSearch(value);
        if (!value) return setSuggestions([]);
        fetchCoordinates(value).then(setSuggestions);
    }

    const handleSelectedCity = (lat: number, lon: number, name: string, country: string) => {
        setSearch(`${name}, ${country}`);
        setSuggestions([]);
        fetchWeather(lat, lon);
    }

    const handleSearch = async () => {
        if (!search) return;
        const data = await fetchCoordinates(search);
        if (data.length === 0) return setError('City not found.');
        const {lat, lon} = data[0];
        setSuggestions([]);
        fetchWeather(lat, lon);
    }

    return (
        <main className={"flex justify-center items-center min-h-[100vh] w-full p-6 bg-gradient-to-br from-[#7EC8E3] via-[#5BB8D4] to-[#3A9AC4]"}>
            <section className="w-full md:max-w-[500px] flex flex-col items-center text-center p-6 md:px-10 bg-white/20 backdrop-blur-lg rounded-2xl drop-shadow-xl text-zinc-700">

                <h1 className={"text-4xl font-thin"}>Weather <span className={"font-black"}>Forecast</span></h1>
                <p className={"text-sm mt-2"}>Enter a place you want to know the weather of and select the option from the dropdown</p>

                <SearchBar
                    search={search}
                    suggestions={suggestions}
                    onInputChange={onInputChange}
                    onSearch={handleSearch}
                    onSelectCity={handleSelectedCity}
                />

                {error && <p className={"text-red-500 mt-4 text-sm"}>{error}</p>}

                {weather && <WeatherCard weather={weather} />}
                {forecast && <Forecast forecast={forecast} />}
                {weather && <WeatherDetails weather={weather} />}

            </section>
        </main>
    );
}

export default App;