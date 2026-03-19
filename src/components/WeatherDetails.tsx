type Props = {
    weather: any;
}

const WeatherDetails = ({weather}: Props) => {
    const details = [
        {label: 'Feels like', value: `${Math.round(weather.main.feels_like)}°C`},
        {label: 'Humidity', value: `${weather.main.humidity}%`},
        {label: 'Wind', value: `${Math.round(weather.wind.speed)} km/h`},
        {label: 'Pressure', value: `${weather.main.pressure} hPa`},
        {label: 'Visibility', value: `${(weather.visibility / 1000).toFixed(1)} km`},
        {label: 'Clouds', value: `${weather.clouds.all}%`},
    ]

    return (
        <div className={"mt-4 w-full bg-white/20 rounded-2xl p-6"}>
            <h3 className={"text-sm font-bold mb-4 text-left"}>Details</h3>
            <div className={"grid grid-cols-3 gap-4"}>
                {details.map((detail, index) => (
                    <div key={index} className={"text-left"}>
                        <p className={"text-xs text-zinc-500"}>{detail.label}</p>
                        <p className={"text-sm font-bold mt-1"}>{detail.value}</p>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default WeatherDetails;