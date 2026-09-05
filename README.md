# 🌦️ WeatherHues

A sleek and dynamic weather application that delivers real-time weather updates based on your current location — with a beautiful UI that adapts its color theme according to the weather conditions.

---

##  Features

*  **Location-Based Weather**
  Automatically detects your current location and shows accurate weather data.

*  **Dynamic UI Themes**
  The app changes its color scheme based on weather conditions:

  * ☀️ Sunny → Warm tones (yellow/orange)
  * 🌧️ Rainy → Cool/dark tones (blue/gray)
  * ☁️ Cloudy → Neutral tones
  * ❄️ Snowy → Light/cool tones

*  **Real-Time Data**
  Displays temperature, weather condition, and location name.

*  **Responsive Design**
  Works seamlessly across desktop and mobile devices.

---

##  Tech Stack

* Frontend: (Add your framework here — e.g., React / HTML / CSS / JS)
* API: (e.g., OpenWeatherMap / WeatherAPI)
* Styling: (CSS / Tailwind / existing repo styles)

---

## Installation & Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/weatherhues.git
   cd weatherhues
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Add your API key:

   * Create a `.env` file in the root directory
   * Add:

     ```env
     WEATHER_API_KEY=your_api_key_here
     ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open in browser:

   ```
   http://localhost:3000
   ```



---

##  Manual Testing Checklist

* [ ] Location permission works correctly
* [ ] Weather data loads properly
* [ ] UI updates based on weather condition
* [ ] Handles API errors gracefully
* [ ] Works on mobile devices
* [ ] Refresh/reload maintains proper state

---

##  Error Handling

* Displays message if location access is denied
* Shows fallback UI if API fails
* Handles loading states smoothly

---

##  Future Improvements

* 5-day weather forecast
* Search weather by city
* Save favorite locations
* Dark mode toggle
* Animations for weather effects

---

##  Contributing

Contributions are welcome! Feel free to fork this repo and submit a pull request.


---


**Made with Love by Savgun kaur rohewal and Jaishal Patel**
