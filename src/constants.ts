export const weatherKey = import.meta.env.VITE_API_KEY;

export const WEATHER_URL = 'https://api.openweathermap.org/data/2.5/weather';
export const FORECAST_URL = 'https://api.openweathermap.org/data/2.5/forecast';
export const GEO_URL = 'https://api.openweathermap.org/geo/1.0/direct';
export const ICON_URL = (icon: string) => `https://openweathermap.org/img/wn/${icon}@2x.png`;