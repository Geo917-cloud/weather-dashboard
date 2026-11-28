import { useState, useEffect } from 'react';
import { Search, MapPin, Wind, Droplets, Bell, Plus, CloudRain } from 'lucide-react';

function App() {
  const [city, setCity] = useState('Nairobi');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 👇 PASTE YOUR OPENWEATHERMAP API KEY HERE 👇
  const API_KEY = '2d0a5be31158e8ff58ccdd8aee0fd91a';

  const fetchWeather = async (searchCity) => {
    if (!searchCity) return;
    setLoading(true);
    setError('');
    setWeather(null);

    try {
      // 1. Fetch Current Weather
      const currentRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${searchCity}&units=metric&appid=${API_KEY}`
      );
      
      if (!currentRes.ok) {
        throw new Error('City not found or API key is not active yet. (New keys take 10-30 mins to activate).');
      }
      
      const currentData = await currentRes.json();
      setWeather(currentData);

      // 2. Fetch 5-Day Forecast
      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${searchCity}&units=metric&appid=${API_KEY}`
      );
      const forecastData = await forecastRes.json();
      
      const dailyData = forecastData.list.filter(item => item.dt_txt.includes("12:00:00"));
      setForecast(dailyData);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather('Nairobi');
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchWeather(city);
  };

  return (
    <div 
      className="min-h-screen w-full bg-cover bg-center flex items-center justify-center p-4 md:p-8 transition-all duration-700 relative"
      style={{ 
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1534088568595-a066f410cbda?q=80&w=2070&auto=format&fit=crop')` 
      }}
    >
      {/* MAIN GLASS CONTAINER */}
      <div className="w-full max-w-6xl h-[90vh] md:h-[80vh] rounded-[2.5rem] flex flex-col p-6 md:p-10 relative overflow-hidden bg-black/10 backdrop-blur-sm border border-white/20 shadow-2xl">
        
        {/* TOP NAVIGATION */}
        <div className="flex justify-between items-center w-full z-10 relative">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
              <CloudRain className="text-white" size={20} />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search city..."
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-black/20 border border-white/20 rounded-full px-4 py-2 text-sm text-white placeholder-white/50 focus:outline-none focus:border-white/50 w-48"
              />
            </form>
            <button type="button" onClick={handleSearch} className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 hover:bg-white/20 transition">
              <Search className="text-white" size={18} />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 hover:bg-white/20 transition">
              <Plus className="text-white" size={18} />
            </button>
            <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 hover:bg-white/20 transition">
              <Bell className="text-white" size={18} />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 border-2 border-white/50 hidden md:block"></div>
          </div>
        </div>

        {/* ERROR MESSAGE */}
        {error && (
          <div className="absolute top-24 left-1/2 -translate-x-1/2 bg-red-900/80 border border-red-500 text-white px-4 py-2 rounded-lg z-50 text-sm max-w-md text-center">
            {error}
          </div>
        )}

        {/* MIDDLE CONTENT */}
        <div className="flex-grow flex flex-col md:flex-row justify-between items-center z-10 relative mt-8 md:mt-0">
          
          {/* LEFT SIDE: Main Weather */}
          {weather ? (
            <div className="md:w-1/2 text-white">
              <p className="text-sm font-medium text-white/70 mb-2">Weather Forecast</p>
              <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-4 drop-shadow-lg capitalize">
                {weather.weather[0].description.split(' ').map((word, i) => (
                  <span key={i} className="block">{word}</span>
                ))}
              </h1>
              <p className="text-sm text-white/70 max-w-sm mb-8 leading-relaxed">
                Currently experiencing {weather.weather[0].description} in {weather.name}. High around {Math.round(weather.main.temp)}°C. Wind from the east at {Math.round(weather.wind.speed)} m/s.
              </p>
            </div>
          ) : (
            !loading && (
              <div className="md:w-1/2 text-white">
                <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4 opacity-50">
                  Search for a city
                </h1>
              </div>
            )
          )}

          {/* RIGHT SIDE: Big Temp & City Cards */}
          <div className="w-full md:w-80 flex flex-col gap-4 mt-8 md:mt-0">
            {/* Main Temperature Card */}
            {weather && (
              <div className="glass-card p-6 flex flex-col justify-center relative overflow-hidden">
                <div className="flex items-center gap-2 text-white/80 text-sm mb-1">
                  <MapPin size={14} /> {weather.name}
                </div>
                <h2 className="text-6xl font-bold text-white tracking-tighter">
                  {Math.round(weather.main.temp)}°C
                </h2>
                <div className="flex gap-4 text-xs text-white/70 mt-4">
                  <span className="flex items-center gap-1"><Wind size={12}/> {Math.round(weather.wind.speed)} m/s</span>
                  <span className="flex items-center gap-1"><Droplets size={12}/> {weather.main.humidity}%</span>
                </div>
              </div>
            )}

            {/* Smaller Static City Cards (Design Elements) */}
            <div className="glass-card p-4 flex justify-between items-center text-white opacity-80 hover:opacity-100 transition cursor-pointer">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-white/60 mb-1">Kenya</p>
                <p className="font-medium text-sm">Mombasa</p>
                <p className="text-[10px] text-white/60">Sunny</p>
              </div>
              <p className="text-3xl font-light">28°</p>
            </div>

            <div className="glass-card p-4 flex justify-between items-center text-white opacity-80 hover:opacity-100 transition cursor-pointer">
              <div>
                <p className="text-[10px] uppercase tracking-wider text-white/60 mb-1">Kenya</p>
                <p className="font-medium text-sm">Kisumu</p>
                <p className="text-[10px] text-white/60">Cloudy</p>
              </div>
              <p className="text-3xl font-light">22°</p>
            </div>
          </div>
        </div>

        {/* BOTTOM FORECAST */}
        {weather && forecast.length > 0 && (
          <div className="mt-auto pt-8 relative z-10 w-full hidden md:block">
            <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-white/30">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-full bg-gradient-to-r from-transparent via-white to-transparent opacity-50 blur-[2px]"></div>
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/4 h-full bg-white shadow-[0_0_15px_#fff]"></div>
            </div>

            <div className="flex justify-between items-end px-4">
              {forecast.slice(0, 6).map((day, index) => (
                <div key={index} className="flex flex-col items-center gap-3">
                  <span className="text-xs text-white/70">
                    {new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                  </span>
                  <span className="font-bold text-white text-xl">{Math.round(day.main.temp)}°</span>
                  <img 
                    src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`} 
                    alt="icon" 
                    className="w-8 h-8 drop-shadow-md brightness-200"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;