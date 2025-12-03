import React from 'react';
import { useParams, Navigate } from 'react-router-dom';
import WeatherCard from '../components/WeatherCard';
import TripHeader from '../components/TripHeader';
import { useTrip } from '../context/TripContext';

const ToolsPage: React.FC = () => {
    const { tripId } = useParams<{ tripId: string }>();
    const { getTrip } = useTrip();
    const trip = getTrip(tripId || '');

    if (!trip) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <TripHeader trip={trip} />

            {/* Content */}
            <div className="px-4 space-y-6">
                <WeatherCard trip={trip} />
            </div>
        </div>
    );
};

export default ToolsPage;
