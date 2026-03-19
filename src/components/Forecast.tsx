import {ICON_URL} from "../constants";

type ForecastItem = {
    dt: number;
    main: {temp_max: number, temp_min: number};
    weather: {description: string, icon: string}[];
}

type Props = {
    forecast: ForecastItem[];
}

const Forecast = ({forecast}: Props) => {
    const daily = forecast.filter((_, index) => index % 8 === 0).slice(0, 5);

    const getDay = (dt: number) => {
        return new Date(dt * 1000).toLocaleDateString('en-US', {weekday: 'short'});
    }

    return (
        <div className={"mt-4 w-full bg-white/20 rounded-2xl p-6"}>
            <h3 className={"text-sm font-bold mb-4 text-left"}>5-day forecast</h3>
            <div className={"grid grid-cols-5 gap-2"}>
                {daily.map((item, index) => (
                    <div key={index} className={"flex flex-col items-center bg-white/20 rounded-xl p-2"}>
                        <p className={"text-xs text-zinc-500"}>{getDay(item.dt)}</p>
                        <img
                            src={ICON_URL(item.weather[0].icon)}
                            alt={item.weather[0].description}
                            className={"w-10 h-10"}
                        />
                        <p className={"text-sm font-bold"}>{Math.round(item.main.temp_max)}°</p>
                        <p className={"text-xs text-zinc-500"}>{Math.round(item.main.temp_min)}°</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Forecast;