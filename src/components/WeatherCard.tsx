import {ICON_URL} from "../constants";

type Props = {
    weather: any;
}

const WeatherCard = ({weather}: Props) => {
    return (
        <div className={"mt-6 w-full bg-white/20 rounded-2xl p-6 flex justify-between items-center"}>
            <div className={"text-left"}>
                <h2 className={"text-2xl font-bold"}>{weather.name}, {weather.sys.country}</h2>
                <p className={"text-6xl font-thin mt-2"}>{Math.round(weather.main.temp)}°C</p>
                <p className={"capitalize mt-2 text-sm"}>{weather.weather[0].description}</p>
            </div>
            <img
                src={ICON_URL(weather.weather[0].icon)}
                alt={weather.weather[0].description}
                className={"w-20 h-20"}
            />
        </div>
    )
}

export default WeatherCard;