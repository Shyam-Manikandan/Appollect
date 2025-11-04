import { useState } from "react";


function Weather() {
  const [cityData, setCityData] = useState([
    { city: "chennai", temperature: 32, humidity: 70, condition: "Sunny" },
    { city: "mumbai", temperature: 29, humidity: 80, condition: "Rainy" },
    { city: "delhi", temperature: 35, humidity: 60, condition: "Hot" },
    { city: "bangalore", temperature: 26, humidity: 65, condition: "Cloudy" },
  ]);
  const [showSearch, setShowSearch] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [search, setSearch] = useState("");
  const [currentWeather, setCurrentWeather] = useState(null);
  const [showAvailableCard, setShowAvailableCard] = useState(true);
  const [showError, setShowError] = useState(false);
 
  const [newCityData, setNewCityData] = useState({
    city: "",
    temperature: "",
    humidity: "",
    condition: "",
  });
  const isFormValid = newCityData.city && newCityData.temperature && newCityData.humidity && newCityData.condition;


  function showAddBtn() {
    setShowSearch(false);
    setShowAddForm(true);
    setShowAvailableCard(false);
    setCurrentWeather(null);
  }

  function showSearchBtn() {
    setShowSearch(true);
    setShowAddForm(false);
    setShowAvailableCard(false);
    setCurrentWeather(null);
  }

  function handleSearch(e) {
    e.preventDefault();

    const cityName = search.trim().toLowerCase();
    if (cityName) {
      const weather = cityData.find(
        (data) => data.city.toLowerCase() === cityName
      );
      if (weather) {
        setCurrentWeather(weather);
        setShowError(false);
      } else {
        setCurrentWeather(null);
        setShowError(true);
      }
      setShowAvailableCard(false);
      setSearch("");
    }
  }

  function handleAddCity(e) {
    e.preventDefault();

    
    const newCity = {
      city: newCityData.city.trim().toLowerCase(),
      temperature: parseInt(newCityData.temperature) || 0,
      humidity: parseInt(newCityData.humidity) || 0,
      condition: newCityData.condition.trim() || "Unknown",
    };
    if (newCity.city) {
      setCityData((prev) => [...prev, newCity]);
      setNewCityData({
        city: "",
        temperature: "",
        humidity: "",
        condition: "",
      });
      setShowAddForm(false);
      setShowSearch(true);
      setShowAvailableCard(true);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-start p-6 pt-20">
      <div>
        <h1 className="text-2xl font-bold text-center text-blue-700 mb-4">
          Weather App
        </h1>

        <div className="flex justify-center gap-4 mb-6">
          <button
            onClick={showSearchBtn}
            className={`px-4 py-2 rounded shadow ${
              showSearch ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            Weather Search
          </button>
          <button
            onClick={showAddBtn}
            className={`px-4 py-2 rounded ${
              showAddForm ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            Add City
          </button>
        </div>

        {showSearch && (
          <form className="flex gap-2 mb-6" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Enter city name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="flex-1 px-3 py-2 border rounded-lg"
              minLength="3"
              title="Condition should be at least 3 characters long"
            />
            <button
              className="px-4 py-2 bg-blue-600 text-white rounded shadow hover:bg-blue-700"
              type="submit"
            >
              Search
            </button>
          </form>
        )}

        {showAddForm && (
          <form className="flex flex-col gap-3 mb-6" onSubmit={handleAddCity}>
            <input
              type="text"
              placeholder="City name"
              value={newCityData.city}
              onChange={(e) =>
                setNewCityData((prev) => ({ ...prev, city: e.target.value }))
              }
              className="px-3 py-2 border rounded-lg"
              title="City name should only contain letters"
            />
            <input
              type="number"
              placeholder="Temperature (^C)"
              value={newCityData.temperature}
              onChange={(e) =>
                setNewCityData((prev) => ({
                  ...prev,
                  temperature: e.target.value,
                }))
              }
              min="-50"
              max="60"
              className="px-3 py-2 border rounded-lg"
            />
            <input
              type="number"
              placeholder="Humidity (%)"
              value={newCityData.humidity}
              onChange={(e) =>
                setNewCityData((prev) => ({
                  ...prev,
                  humidity: e.target.value,
                }))
              }
              min="0"
              max="100"
              title="Humidity must be between 0 and 100%"
              className="px-3 py-2 border rounded-lg"
            />
            <input
              type="text"
              placeholder="Condition (e.g., Sunny)"
              value={newCityData.condition}
              onChange={(e) =>
                setNewCityData((prev) => ({
                  ...prev,
                  condition: e.target.value,
                }))
              }
              minLength="3"
              title="Condition should be at least 3 characters long"
              className="px-3 py-2 border rounded-lg"
            />
            <button
              type="submit"
              disabled={!isFormValid}
               className={`px-4 py-2 rounded-lg shadow-md transition 
                ${ isFormValid ? "bg-green-600 text-white hover:bg-green-700"
                   : "bg-gray-300 text-gray-500 cursor-not-allowed"
                }`}
            >
              Add City
            </button>
          </form>
        )}

        {showAvailableCard && !currentWeather && (
          <p className="text-center text-gray-600 italic mb-4">
            Enter a city to see the weather details
          </p>
        )}

        {showError && (
          <p className="text-center text-gray-600 italic mb-4">No City found</p>
        )}

        {currentWeather && (
          <div className="bg-blue-50 border border-blue-200 rounded-xl shadow p-4 mb-6">
            <h2 className="text-lg font-semibold text-blue-700 mb-2">
              Weather Details
            </h2>
            <div className="space-y-1 text-gray-700">
              <p>
                <strong>City:</strong> {currentWeather.city}
              </p>
              <p>
                <strong>Condition:</strong> {currentWeather.condition}
              </p>
              <p>
                <strong>Humidity:</strong> {currentWeather.humidity}%
              </p>
              <p>
                <strong>Temperature:</strong> {currentWeather.temperature}°C
              </p>
            </div>
          </div>
        )}

        <div className="bg-gray-50 border border-gray-200 rounded-xl shadow p-4">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">
            Available Cities
          </h2>
          <ul className="flex flex-wrap gap-2">
            {cityData.map((data) => (
              <li
                key={data.city}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm shadow"
              >
                {data.city}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Weather;
