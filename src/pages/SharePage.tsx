import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Palette, MapPin, ExternalLink, Home } from 'lucide-react';
import { useTrip } from '../context/TripContext';
import DayTabs from '../components/DayTabs';

const SharePage: React.FC = () => {
    const { tripId } = useParams<{ tripId: string }>();
    const { getTrip } = useTrip();
    const trip = getTrip(tripId || '');
    const [activeDay, setActiveDay] = useState('DAY 1');

    if (!trip) {
        return <div className="p-8 text-center">Trip not found</div>;
    }

    const days = Object.keys(trip.itinerary);
    const currentActivities = trip.itinerary[activeDay] || [];

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            {/* Shared Header */}
            <div className="bg-gradient-to-br from-purple-600 to-indigo-600 p-6 rounded-b-[2.5rem] text-white shadow-lg mb-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-50">
                    <Palette size={24} />
                </div>

                <div className="flex justify-between items-start mb-4">
                    <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                        Read Only View
                    </div>
                    <Link to="/" className="bg-white/20 hover:bg-white/30 p-2 rounded-full transition-colors">
                        <Home size={20} />
                    </Link>
                </div>

                <h1 className="text-3xl font-bold mb-2">{trip.title}</h1>
                <div className="flex items-center space-x-2">
                    <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-1 rounded-full text-sm font-medium">
                        {trip.subtitle} | {trip.dateRange}
                    </div>
                    <div className="text-xl">
                        {trip.country === 'Japan' && '🇯🇵'}
                        {trip.country === 'Taiwan' && '🇹🇼'}
                        {trip.country === 'South Korea' && '🇰🇷'}
                        {trip.country === 'USA' && '🇺🇸'}
                        {trip.country === 'Thailand' && '🇹🇭'}
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="px-4">
                <div className="mb-6">
                    <DayTabs days={days} activeDay={activeDay} onDayChange={setActiveDay} />
                </div>

                <div className="space-y-4">
                    {currentActivities.length === 0 ? (
                        <div className="text-center text-gray-400 py-8">
                            No activities planned for this day.
                        </div>
                    ) : (
                        currentActivities.map((activity) => (
                            <div key={activity.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex">
                                <div className="mr-4 flex flex-col items-center min-w-[3.5rem]">
                                    <span className="text-lg font-bold text-gray-800">{activity.time}</span>
                                    <div className="h-full w-0.5 bg-gray-100 my-2 rounded-full"></div>
                                </div>
                                <div className="flex-1 pb-2">
                                    <h3 className="text-lg font-bold text-gray-800 mb-1">{activity.title}</h3>
                                    {activity.description && (
                                        <p className="text-gray-600 text-sm mb-2 leading-relaxed">{activity.description}</p>
                                    )}

                                    {(activity.locationLink || activity.infoLink) && (
                                        <div className="flex gap-2 mt-3">
                                            {activity.locationLink && (
                                                <a
                                                    href={activity.locationLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center px-3 py-1.5 rounded-lg bg-gray-50 text-gray-600 text-xs font-medium hover:bg-gray-100 transition-colors"
                                                >
                                                    <MapPin size={14} className="mr-1.5" />
                                                    Map
                                                </a>
                                            )}
                                            {activity.infoLink && (
                                                <a
                                                    href={activity.infoLink}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center px-3 py-1.5 rounded-lg bg-gray-50 text-gray-600 text-xs font-medium hover:bg-gray-100 transition-colors"
                                                >
                                                    <ExternalLink size={14} className="mr-1.5" />
                                                    Info
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default SharePage;
