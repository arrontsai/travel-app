import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Plus } from 'lucide-react';
import DayTabs from '../components/DayTabs';
import ActivityCard from '../components/ActivityCard';
import EditActivityModal from '../components/EditActivityModal';
import EditTripModal from '../components/EditTripModal';
import TripHeader from '../components/TripHeader';
import { useTrip, type Activity } from '../context/TripContext';

const ItineraryPage: React.FC = () => {
    const { tripId } = useParams<{ tripId: string }>();
    const { getTrip, updateTrip } = useTrip();
    const trip = getTrip(tripId || '');

    const [activeDay, setActiveDay] = useState('DAY 1');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditTripModalOpen, setIsEditTripModalOpen] = useState(false);
    const [editingActivity, setEditingActivity] = useState<Activity | undefined>(undefined);

    if (!trip) {
        return <Navigate to="/" replace />;
    }

    const days = Object.keys(trip.itinerary);
    const currentActivities = trip.itinerary[activeDay] || [];

    const handleAddActivity = () => {
        setEditingActivity(undefined);
        setIsModalOpen(true);
    };

    const handleEditActivity = (activity: Activity) => {
        setEditingActivity(activity);
        setIsModalOpen(true);
    };

    const handleSaveActivity = (activity: Activity) => {
        const newItinerary = { ...trip.itinerary };
        const dayActivities = newItinerary[activeDay] || [];

        if (editingActivity) {
            // Update existing
            newItinerary[activeDay] = dayActivities.map((a) =>
                a.id === activity.id ? activity : a
            );
        } else {
            // Add new
            newItinerary[activeDay] = [...dayActivities, activity].sort((a, b) =>
                a.time.localeCompare(b.time)
            );
        }

        updateTrip({ ...trip, itinerary: newItinerary });
    };

    const handleDeleteActivity = (id: string) => {
        const newItinerary = { ...trip.itinerary };
        newItinerary[activeDay] = newItinerary[activeDay].filter((a) => a.id !== id);
        updateTrip({ ...trip, itinerary: newItinerary });
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <TripHeader trip={trip} onEdit={() => setIsEditTripModalOpen(true)} />

            {/* Content */}
            <div className="px-4">
                <div className="mb-4">
                    <DayTabs days={days} activeDay={activeDay} onDayChange={setActiveDay} />
                </div>

                {/* Add/Remove Day Buttons */}
                <div className="flex space-x-2 mb-6">
                    <button
                        onClick={() => {
                            const nextDayNum = days.length + 1;
                            const newDay = `DAY ${nextDayNum}`;
                            const newItinerary = { ...trip.itinerary, [newDay]: [] };
                            updateTrip({ ...trip, itinerary: newItinerary });
                            setActiveDay(newDay);
                        }}
                        className="flex-1 py-2 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary-light transition-colors flex items-center justify-center"
                    >
                        <Plus className="mr-1" size={16} />
                        新增天數
                    </button>
                    {days.length > 1 && (
                        <button
                            onClick={() => {
                                if (!confirm(`確定要刪除 ${activeDay} 嗎？`)) return;
                                const newItinerary = { ...trip.itinerary };
                                delete newItinerary[activeDay];
                                updateTrip({ ...trip, itinerary: newItinerary });
                                setActiveDay('DAY 1');
                            }}
                            className="px-4 py-2 bg-red-100 text-red-600 rounded-xl text-sm font-bold hover:bg-red-200 transition-colors"
                        >
                            刪除此天
                        </button>
                    )}
                </div>

                <div className="space-y-4">
                    {currentActivities.map((activity) => (
                        <div key={activity.id} onClick={() => handleEditActivity(activity)} className="cursor-pointer">
                            <ActivityCard {...activity} />
                        </div>
                    ))}

                    <button
                        onClick={handleAddActivity}
                        className="w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 font-bold flex items-center justify-center hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
                    >
                        <Plus className="mr-2" />
                        新增行程
                    </button>
                </div>
            </div>

            <EditActivityModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveActivity}
                onDelete={handleDeleteActivity}
                initialData={editingActivity}
            />

            <EditTripModal
                isOpen={isEditTripModalOpen}
                onClose={() => setIsEditTripModalOpen(false)}
                trip={trip}
                onSave={(updates) => updateTrip({ ...trip, ...updates })}
            />
        </div>
    );
};

export default ItineraryPage;
