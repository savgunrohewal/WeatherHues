const WEATHER_CODES = {
  0: { label: 'Clear sky', icon: '☀️', theme: 'sunny' },
  1: { label: 'Mostly clear', icon: '🌤️', theme: 'sunny' },
  2: { label: 'Partly cloudy', icon: '⛅', theme: 'cloudy' },
  3: { label: 'Overcast', icon: '☁️', theme: 'cloudy' },
  45: { label: 'Fog', icon: '🌫️', theme: 'cloudy' },
  48: { label: 'Depositing rime fog', icon: '🌫️', theme: 'cloudy' },
  51: { label: 'Light drizzle', icon: '🌦️', theme: 'rainy' },
  53: { label: 'Drizzle', icon: '🌦️', theme: 'rainy' },
  55: { label: 'Dense drizzle', icon: '🌧️', theme: 'rainy' },
  61: { label: 'Slight rain', icon: '🌦️', theme: 'rainy' },
  63: { label: 'Rain', icon: '🌧️', theme: 'rainy' },
  65: { label: 'Heavy rain', icon: '🌧️', theme: 'rainy' },
  71: { label: 'Slight snow', icon: '🌨️', theme: 'cool' },
  73: { label: 'Snow', icon: '❄️', theme: 'cool' },
  75: { label: 'Heavy snow', icon: '❄️', theme: 'cool' },
  80: { label: 'Rain showers', icon: '🌦️', theme: 'rainy' },
  81: { label: 'Rain showers', icon: '🌧️', theme: 'rainy' },
  82: { label: 'Violent rain showers', icon: '⛈️', theme: 'rainy' },
  95: { label: 'Thunderstorm', icon: '⛈️', theme: 'stormy' },
  96: { label: 'Thunderstorm with hail', icon: '⛈️', theme: 'stormy' },
  99: { label: 'Thunderstorm with hail', icon: '⛈️', theme: 'stormy' },
};

const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';
const GEO_API = 'https://geocoding-api.open-meteo.com/v1/search';
const REVERSE_GEO_API = 'https://geocoding-api.open-meteo.com/v1/reverse';

function getWeatherDescriptor(code) {
  return WEATHER_CODES[code] || { label: 'Unknown conditions', icon: '🌍', theme: 'neutral' };
}

async function fetchJson(url) {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`);
  }

  return response.json();
}

function formatLocationName(place) {
  return [place.name, place.admin1, place.country].filter(Boolean).join(', ');
}

function normalizeWeatherData(weatherResponse, place) {
  const current = weatherResponse.current;
  const descriptor = getWeatherDescriptor(current.weather_code);

  return {
    locationName: formatLocationName(place),
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    windSpeed: Math.round(current.wind_speed_10m),
    observedAt: current.time,
    condition: descriptor.label,
    icon: descriptor.icon,
    theme: descriptor.theme,
  };
}

async function fetchWeather(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    current: 'temperature_2m,apparent_temperature,weather_code,wind_speed_10m',
    timezone: 'auto',
  });

  return fetchJson(`${WEATHER_API}?${params.toString()}`);
}

async function reverseGeocode(latitude, longitude) {
  const params = new URLSearchParams({
    latitude: String(latitude),
    longitude: String(longitude),
    count: '1',
    language: 'en',
  });

  const data = await fetchJson(`${REVERSE_GEO_API}?${params.toString()}`);

  if (!data.results?.length) {
    throw new Error('Unable to determine your location name.');
  }

  return data.results[0];
}

export async function getWeatherByCoordinates(latitude, longitude) {
  const [place, weather] = await Promise.all([
    reverseGeocode(latitude, longitude),
    fetchWeather(latitude, longitude),
  ]);

  return normalizeWeatherData(weather, place);
}

export async function searchLocation(query) {
  const params = new URLSearchParams({
    name: query,
    count: '1',
    language: 'en',
    format: 'json',
  });

  const data = await fetchJson(`${GEO_API}?${params.toString()}`);

  if (!data.results?.length) {
    throw new Error('No matching location found.');
  }

  return data.results[0];
}

export async function getWeatherByQuery(query) {
  const place = await searchLocation(query);
  const weather = await fetchWeather(place.latitude, place.longitude);
  return normalizeWeatherData(weather, place);
}

export { getWeatherDescriptor };
