import { getWeatherByCoordinates, getWeatherByQuery } from './weatherService.js';
import { applyTheme } from './theme.js';

const state = {
  weather: null,
  loading: false,
  error: '',
  lastRequest: null,
};

const elements = {
  root: document.querySelector('.app-shell'),
  locationButton: document.querySelector('#location-button'),
  refreshButton: document.querySelector('#refresh-button'),
  searchForm: document.querySelector('#search-form'),
  locationInput: document.querySelector('#location-input'),
  status: document.querySelector('#status'),
  display: document.querySelector('#weather-display'),
  locationName: document.querySelector('#location-name'),
  weatherSummary: document.querySelector('#weather-summary'),
  weatherIcon: document.querySelector('#weather-icon'),
  temperature: document.querySelector('#temperature'),
  feelsLike: document.querySelector('#feels-like'),
  windSpeed: document.querySelector('#wind-speed'),
  observationTime: document.querySelector('#observation-time'),
};

function setStatus(message, isError = false) {
  elements.status.textContent = message;
  elements.status.dataset.error = String(isError);
}

function setLoading(loading, message = 'Loading weather...') {
  state.loading = loading;
  elements.locationButton.disabled = loading;
  elements.refreshButton.disabled = loading;
  elements.searchForm.querySelector('button').disabled = loading;

  if (loading) {
    setStatus(message);
  }
}

function formatObservationTime(isoString) {
  return new Intl.DateTimeFormat(undefined, {
    hour: 'numeric',
    minute: '2-digit',
    weekday: 'short',
  }).format(new Date(isoString));
}

function renderWeather(weather) {
  state.weather = weather;
  state.error = '';
  elements.display.hidden = false;
  elements.locationName.textContent = weather.locationName;
  elements.weatherSummary.textContent = weather.condition;
  elements.weatherIcon.textContent = weather.icon;
  elements.temperature.textContent = `${weather.temperature}°C`;
  elements.feelsLike.textContent = `Feels like ${weather.feelsLike}°C`;
  elements.windSpeed.textContent = `${weather.windSpeed} km/h`;
  elements.observationTime.textContent = formatObservationTime(weather.observedAt);
  setStatus('Weather updated.');
  applyTheme(elements.root, weather.theme);
}

function handleError(error) {
  state.error = error.message || 'Something went wrong.';
  setStatus(state.error, true);
}

async function loadWeather(task, loadingMessage) {
  setLoading(true, loadingMessage);

  try {
    const weather = await task();
    renderWeather(weather);
  } catch (error) {
    handleError(error);
  } finally {
    setLoading(false);
  }
}

function requestCurrentLocation() {
  if (!navigator.geolocation) {
    handleError(new Error('Geolocation is not supported in this browser. Search for a city instead.'));
    return;
  }

  navigator.geolocation.getCurrentPosition(
    ({ coords }) => {
      state.lastRequest = {
        type: 'coordinates',
        latitude: coords.latitude,
        longitude: coords.longitude,
      };
      loadWeather(
        () => getWeatherByCoordinates(coords.latitude, coords.longitude),
        'Getting your local weather...'
      );
    },
    (error) => {
      const message = error.code === error.PERMISSION_DENIED
        ? 'Location access was denied. Search for a city instead.'
        : 'Unable to get your location. Search for a city instead.';
      handleError(new Error(message));
    },
    { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
  );
}

function refreshWeather() {
  if (!state.lastRequest) {
    requestCurrentLocation();
    return;
  }

  if (state.lastRequest.type === 'coordinates') {
    loadWeather(
      () => getWeatherByCoordinates(state.lastRequest.latitude, state.lastRequest.longitude),
      'Refreshing weather...'
    );
    return;
  }

  loadWeather(() => getWeatherByQuery(state.lastRequest.query), 'Refreshing weather...');
}

elements.locationButton.addEventListener('click', requestCurrentLocation);
elements.refreshButton.addEventListener('click', refreshWeather);
elements.searchForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const query = elements.locationInput.value.trim();

  if (!query) {
    handleError(new Error('Enter a city name to search.'));
    return;
  }

  state.lastRequest = { type: 'query', query };
  loadWeather(() => getWeatherByQuery(query), `Searching weather for ${query}...`);
});

applyTheme(elements.root, 'neutral');
requestCurrentLocation();
