import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Map, Calendar, Trash2 } from 'lucide-react';
import { useTrip, type Trip } from '../context/TripContext';
import CreateTripModal from '../components/CreateTripModal';

const TripListPage: React.FC = () => {
    const { trips, addTrip, deleteTrip } = useTrip();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleCreateTrip = (newTrip: Trip) => {
        addTrip(newTrip);
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6 flex justify-center">
            <div className="w-full max-w-md">
                <h1 className="text-3xl font-bold text-gray-800 mb-6 flex items-center">
                    <Map className="mr-3 text-primary" />
                    我的旅程
                </h1>

                <div className="grid gap-4">
                    {trips.map((trip) => (
                        <div key={trip.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 relative group transition-all hover:shadow-md">
                            <Link to={`/trip/${trip.id}`} className="block">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-gray-800">{trip.title}</h3>
                                    <span className="text-2xl">
                                        {trip.country === 'Japan' && '🇯🇵'}
                                        {trip.country === 'Taiwan' && '🇹🇼'}
                                        {trip.country === 'South Korea' && '🇰🇷'}
                                        {trip.country === 'USA' && '🇺🇸'}
                                        {trip.country === 'Thailand' && '🇹🇭'}
                                    </span>
                                </div>
                                <p className="text-gray-500 text-sm mb-3">{trip.subtitle}</p>
                                <div className="flex items-center text-xs text-gray-400 bg-gray-50 inline-block px-2 py-1 rounded-md">
                                    <Calendar className="w-3 h-3 mr-1" />
                                    {trip.dateRange}
                                </div>
                            </Link>

                            <button
                                onClick={(e) => {
                                    e.preventDefault();
                                    if (confirm('確定要刪除此行程嗎？')) {
                                        deleteTrip(trip.id);
                                    }
                                }}
                                className="absolute top-4 right-4 text-gray-300 hover:text-red-500 p-2"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}

                    <button
                        onClick={() => setIsModalOpen(true)}
                        className="w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 font-bold flex items-center justify-center hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
                    >
                        <Plus className="mr-2" />
                        建立新旅程
                    </button>
                </div>
            </div>

            <CreateTripModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onCreate={handleCreateTrip}
            />
        </div>
    );
};

export default TripListPage;
