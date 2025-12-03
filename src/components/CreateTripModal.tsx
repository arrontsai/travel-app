import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { type Trip } from '../context/TripContext';

interface CreateTripModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreate: (trip: Trip) => void;
}

// Country to currency and capital mapping
const COUNTRY_MAPPINGS: Record<string, { currency: string; capital: string; flag: string }> = {
    // Asia
    'japan': { currency: 'JPY', capital: 'Tokyo', flag: '🇯🇵' },
    'taiwan': { currency: 'TWD', capital: 'Taipei', flag: '🇹🇼' },
    'south korea': { currency: 'KRW', capital: 'Seoul', flag: '🇰🇷' },
    'korea': { currency: 'KRW', capital: 'Seoul', flag: '🇰🇷' },
    'thailand': { currency: 'THB', capital: 'Bangkok', flag: '🇹🇭' },
    'singapore': { currency: 'SGD', capital: 'Singapore', flag: '🇸🇬' },
    'malaysia': { currency: 'MYR', capital: 'Kuala Lumpur', flag: '🇲🇾' },
    'vietnam': { currency: 'VND', capital: 'Hanoi', flag: '🇻🇳' },
    'china': { currency: 'CNY', capital: 'Beijing', flag: '🇨🇳' },
    'hong kong': { currency: 'HKD', capital: 'Hong Kong', flag: '🇭🇰' },

    // Americas
    'usa': { currency: 'USD', capital: 'New York', flag: '🇺🇸' },
    'united states': { currency: 'USD', capital: 'New York', flag: '🇺🇸' },
    'canada': { currency: 'CAD', capital: 'Toronto', flag: '🇨🇦' },
    'mexico': { currency: 'MXN', capital: 'Mexico City', flag: '🇲🇽' },

    // Europe
    'united kingdom': { currency: 'GBP', capital: 'London', flag: '🇬🇧' },
    'uk': { currency: 'GBP', capital: 'London', flag: '🇬🇧' },
    'france': { currency: 'EUR', capital: 'Paris', flag: '🇫🇷' },
    'germany': { currency: 'EUR', capital: 'Berlin', flag: '🇩🇪' },
    'italy': { currency: 'EUR', capital: 'Rome', flag: '🇮🇹' },
    'spain': { currency: 'EUR', capital: 'Madrid', flag: '🇪🇸' },
    'netherlands': { currency: 'EUR', capital: 'Amsterdam', flag: '🇳🇱' },

    // Oceania
    'australia': { currency: 'AUD', capital: 'Sydney', flag: '🇦🇺' },
    'new zealand': { currency: 'NZD', capital: 'Auckland', flag: '🇳🇿' },
};

const CreateTripModal: React.FC<CreateTripModalProps> = ({ isOpen, onClose, onCreate }) => {
    const [title, setTitle] = useState('');
    const [subtitle, setSubtitle] = useState('');
    const [dateRange, setDateRange] = useState('');
    const [country, setCountry] = useState('');
    const [currency, setCurrency] = useState('USD');
    const [weatherLocation, setWeatherLocation] = useState('New York');

    // Auto-map country to currency and capital
    useEffect(() => {
        const countryLower = country.toLowerCase().trim();
        const mapping = COUNTRY_MAPPINGS[countryLower];

        if (mapping) {
            setCurrency(mapping.currency);
            setWeatherLocation(mapping.capital);
        } else if (country.trim()) {
            // Default for unknown countries
            setCurrency('USD');
            setWeatherLocation(country.trim());
        }
    }, [country]);

    if (!isOpen) return null;

    const handleCreate = () => {
        if (!title || !dateRange || !country) {
            alert('請填寫所有必填欄位');
            return;
        }

        const newTrip: Trip = {
            id: Date.now().toString(),
            title,
            subtitle: subtitle || '',
            dateRange,
            country: country.trim(),
            currency,
            weatherLocation,
            itinerary: {
                'DAY 1': []
            },
            expenses: [],
            checklist: [
                {
                    id: 'clothing',
                    title: '衣物類',
                    items: [
                        { id: 'c1', label: '換洗衣物', checked: false },
                        { id: 'c2', label: '睡衣 / 貼身衣物', checked: false },
                        { id: 'c3', label: '好走的鞋子', checked: false },
                    ],
                },
                {
                    id: 'electronics',
                    title: '電子類',
                    items: [
                        { id: 'e1', label: '萬用轉接頭 / 充電器', checked: false },
                        { id: 'e2', label: '行動電源', checked: false },
                    ],
                },
                {
                    id: 'medicine',
                    title: '藥品類',
                    items: [
                        { id: 'm1', label: '胃藥 / 感冒藥 / OK繃', checked: false },
                    ],
                },
            ],
        };

        onCreate(newTrip);

        // Reset form
        setTitle('');
        setSubtitle('');
        setDateRange('');
        setCountry('');
        setCurrency('USD');
        setWeatherLocation('New York');
        onClose();
    };

    const countryLower = country.toLowerCase().trim();
    const mapping = COUNTRY_MAPPINGS[countryLower];
    const suggestedFlag = mapping?.flag || '🌍';

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">建立新旅程</h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            行程名稱 <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none"
                            placeholder="例如：東京七日遊"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            副標題
                        </label>
                        <input
                            type="text"
                            value={subtitle}
                            onChange={(e) => setSubtitle(e.target.value)}
                            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none"
                            placeholder="例如：Japan Trip"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            國家/地區 <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                value={country}
                                onChange={(e) => setCountry(e.target.value)}
                                className="w-full p-3 pr-12 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none"
                                placeholder="例如：Japan, Taiwan, USA..."
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-2xl">
                                {suggestedFlag}
                            </div>
                        </div>
                        {mapping && (
                            <p className="text-xs text-green-600 mt-1.5 flex items-center">
                                <span className="mr-1">✓</span>
                                自動設定：{mapping.currency} ({mapping.capital})
                            </p>
                        )}
                        {country && !mapping && (
                            <p className="text-xs text-amber-600 mt-1.5">
                                ⚠️ 未識別國家，預設為 USD
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            旅遊日期 <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            value={dateRange}
                            onChange={(e) => setDateRange(e.target.value)}
                            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none"
                            placeholder="例如：2026.01.01-01.07"
                        />
                    </div>

                    <div className="flex space-x-3 pt-4">
                        <button
                            onClick={onClose}
                            className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                        >
                            取消
                        </button>
                        <button
                            onClick={handleCreate}
                            className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-light transition-colors"
                        >
                            建立旅程
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateTripModal;
