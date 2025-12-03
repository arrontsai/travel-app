import React from 'react';
import { useParams } from 'react-router-dom';
import TripHeader from '../components/TripHeader';
import WeatherCard from '../components/WeatherCard';
import BackupRestore from '../components/BackupRestore';
import { useTrip } from '../context/TripContext';

const ToolsPage: React.FC = () => {
    const { tripId } = useParams<{ tripId: string }>();
    const { getTrip } = useTrip();
    const trip = getTrip(tripId || '');

    if (!trip) return <div>Trip not found</div>;

    return (
        <div className="pb-24">
            <TripHeader trip={trip} />

            <div className="px-4 mt-4 space-y-6">
                <WeatherCard trip={trip} />
                <BackupRestore />
            </div>
        </div>
    );
};

export default ToolsPage;
