import React, { useState, useEffect } from 'react';
import { CloudSun, CloudRain, Sun, Wind, Plus, X, Cloud } from 'lucide-react';
import { type Trip } from '../context/TripContext';

interface City {
    id: string;
    name: string;
}

interface DayForecast {
    day: string;
    temp: number;
    condition: string;
    precipitation: number;
}

interface CachedWeatherData {
    data: DayForecast[];
    timestamp: number;
}

interface WeatherCardProps {
    trip: Trip;
}

// API Keys from environment variables
const GOOGLE_WEATHER_API_KEY = import.meta.env.VITE_GOOGLE_WEATHER_API_KEY || '';
const CACHE_DURATION = 6 * 60 * 60 * 1000; // 6 hours in milliseconds
const CACHE_KEY_PREFIX = 'weather_cache_';

const WeatherCard: React.FC<WeatherCardProps> = ({ trip }) => {
    const [cities, setCities] = useState<City[]>([
        { id: '1', name: trip.weatherLocation }
    ]);
    const [weatherData, setWeatherData] = useState<Record<string, DayForecast[]>>({});
    const [loading, setLoading] = useState<Record<string, boolean>>({});
    const [newCityName, setNewCityName] = useState('');
    const [showAddCity, setShowAddCity] = useState(false);

    // Load cached data from localStorage
    const getCachedWeather = (cityName: string): DayForecast[] | null => {
        try {
            const cached = localStorage.getItem(`${CACHE_KEY_PREFIX}${cityName}`);
            if (!cached) return null;

            const { data, timestamp }: CachedWeatherData = JSON.parse(cached);
            const now = Date.now();

            // Check if cache is still valid (less than 6 hours old)
            if (now - timestamp < CACHE_DURATION) {
                console.log(`Using cached weather for ${cityName}`);
                return data;
            }

            // Cache expired, remove it
            localStorage.removeItem(`${CACHE_KEY_PREFIX}${cityName}`);
            return null;
        } catch (error) {
            console.error('Error reading cache:', error);
            return null;
        }
    };

    // Save weather data to localStorage
    const cacheWeather = (cityName: string, data: DayForecast[]) => {
        try {
            const cacheData: CachedWeatherData = {
                data,
                timestamp: Date.now()
            };
            localStorage.setItem(`${CACHE_KEY_PREFIX}${cityName}`, JSON.stringify(cacheData));
            console.log(`Cached weather for ${cityName}`);
        } catch (error) {
            console.error('Error caching weather:', error);
        }
    };

    const fetchWeather = async (cityName: string) => {
        // Check cache first
        const cached = getCachedWeather(cityName);
        if (cached) {
            setWeatherData(prev => ({ ...prev, [cityName]: cached }));
            return;
        }

        try {
            setLoading(prev => ({ ...prev, [cityName]: true }));
            console.log(`Fetching weather for ${cityName} using Google API`);

            // TODO: Implement Google Weather API fetch here
            // For now, we'll use mock data to prevent errors since we removed OpenWeather
            // const response = await fetch(`YOUR_GOOGLE_API_ENDPOINT?key=${GOOGLE_WEATHER_API_KEY}...`);

            // Simulating API call
            await new Promise(resolve => setTimeout(resolve, 500));

            const mockData = getMockWeather();

            // Cache the result
            cacheWeather(cityName, mockData);
            setWeatherData(prev => ({ ...prev, [cityName]: mockData }));
        } catch (error) {
            console.error('Failed to fetch weather:', error);
            const mockData = getMockWeather();
            setWeatherData(prev => ({ ...prev, [cityName]: mockData }));
        } finally {
            setLoading(prev => ({ ...prev, [cityName]: false }));
        }
    };

    const processWeatherData = (data: any): DayForecast[] => {
        const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
        const forecasts: DayForecast[] = [];

        // Get current day of week
        const today = new Date().getDay();

        // Group by day and take one forecast per day (noon forecast preferred)
        for (let i = 0; i < 5; i++) {
            const dayIndex = (i * 8) % data.list.length; // ~24 hours apart
            const dayData = data.list[dayIndex] || data.list[0];
            const dayOfWeek = (today + i) % 7;

            forecasts.push({
                day: days[dayOfWeek],
                temp: Math.round(dayData.main.temp),
                condition: dayData.weather[0].main,
                precipitation: dayData.pop ? Math.round(dayData.pop * 100) : 10
            });
        }

        return forecasts;
    };

    const getMockWeather = (): DayForecast[] => [
        { day: 'MON', temp: 12, condition: 'Clear', precipitation: 10 },
        { day: 'TUE', temp: 10, condition: 'Clouds', precipitation: 30 },
        { day: 'WED', temp: 8, condition: 'Rain', precipitation: 80 },
        { day: 'THU', temp: 7, condition: 'Clouds', precipitation: 20 },
        { day: 'FRI', temp: 11, condition: 'Clear', precipitation: 5 }
    ];

    useEffect(() => {
        cities.forEach(city => {
            if (!weatherData[city.name] && !loading[city.name]) {
                fetchWeather(city.name);
            }
        });
    }, [cities]);

    const getWeatherIcon = (condition: string) => {
        const iconProps = { size: 24, className: "mb-1" };
        switch (condition.toLowerCase()) {
            case 'clear':
                return <Sun {...iconProps} className="text-yellow-400 mb-1" />;
            case 'clouds':
                return <CloudSun {...iconProps} className="text-primary mb-1" />;
            case 'rain':
            case 'drizzle':
                return <CloudRain {...iconProps} className="text-blue-400 mb-1" />;
            case 'wind':
                return <Wind {...iconProps} className="text-gray-400 mb-1" />;
            default:
                return <Cloud {...iconProps} className="text-gray-400 mb-1" />;
        }
    };

    const handleAddCity = () => {
        if (!newCityName.trim()) return;

        const newCity: City = {
            id: Date.now().toString(),
            name: newCityName.trim()
        };
        setCities([...cities, newCity]);
        setNewCityName('');
        setShowAddCity(false);
    };

    const handleRemoveCity = (id: string) => {
        if (cities.length <= 1) {
            alert('至少需要保留一個城市');
            return;
        }
        const cityToRemove = cities.find(c => c.id === id);
        if (cityToRemove) {
            setWeatherData(prev => {
                const newData = { ...prev };
                delete newData[cityToRemove.name];
                return newData;
            });
            // Optionally clear cache for removed city
            localStorage.removeItem(`${CACHE_KEY_PREFIX}${cityToRemove.name}`);
        }
        setCities(cities.filter(c => c.id !== id));
    };

    return (
        <div className="space-y-4">
            {/* Cache Info */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-xs text-blue-700">
                <p><strong>📊 節省 API 用量：</strong>天氣資料會快取 6 小時，大幅減少 API 呼叫次數</p>
            </div>

            {cities.map((city, index) => {
                const forecast = weatherData[city.name] || getMockWeather();
                const isLoading = loading[city.name];

                return (
                    <div key={city.id} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 relative">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-bold text-gray-800 flex items-center">
                                <CloudSun className="mr-2 text-primary" />
                                當地天氣 ({city.name})
                            </h2>
                            {index > 0 && (
                                <button
                                    onClick={() => handleRemoveCity(city.id)}
                                    className="text-gray-300 hover:text-red-500 p-1"
                                >
                                    <X size={18} />
                                </button>
                            )}
                        </div>

                        {isLoading ? (
                            <div className="flex justify-center items-center py-8">
                                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                            </div>
                        ) : (
                            <div className="flex justify-between items-center text-center">
                                {forecast.map((day, idx) => (
                                    <div key={idx} className="flex flex-col items-center">
                                        <span className="text-xs text-gray-400 mb-1">{day.day}</span>
                                        {getWeatherIcon(day.condition)}
                                        <span className="font-bold text-gray-700">{day.temp}°</span>
                                        <span className="text-xs text-blue-400 mt-1">☔ {day.precipitation}%</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                );
            })}

            {/* Add City Section */}
            {showAddCity ? (
                <div className="bg-white rounded-2xl p-6 shadow-sm border-2 border-primary">
                    <h3 className="text-lg font-bold text-gray-800 mb-4">新增城市天氣</h3>
                    <div className="space-y-3">
                        <input
                            type="text"
                            value={newCityName}
                            onChange={(e) => setNewCityName(e.target.value)}
                            placeholder={`例如：${trip.country === 'Japan' ? 'Osaka, Kyoto' : trip.country === 'Taiwan' ? 'Taichung, Kaohsiung' : 'Other City'}`}
                            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none"
                            autoFocus
                            onKeyPress={(e) => e.key === 'Enter' && handleAddCity()}
                        />
                        <div className="flex space-x-3">
                            <button
                                onClick={() => {
                                    setShowAddCity(false);
                                    setNewCityName('');
                                }}
                                className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                            >
                                取消
                            </button>
                            <button
                                onClick={handleAddCity}
                                className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-light transition-colors"
                            >
                                確認
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <button
                    onClick={() => setShowAddCity(true)}
                    className="w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 font-bold flex items-center justify-center hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
                >
                    <Plus className="mr-2" />
                    新增其他城市天氣
                </button>
            )}
        </div>
    );
};

export default WeatherCard;
