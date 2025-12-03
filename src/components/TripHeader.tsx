import React from 'react';
import { Link } from 'react-router-dom';
import { Palette, ArrowLeft, Share2, Edit2 } from 'lucide-react';
import { type Trip } from '../context/TripContext';

interface TripHeaderProps {
    trip: Trip;
    onEdit?: () => void;
}

const TripHeader: React.FC<TripHeaderProps> = ({ trip, onEdit }) => {
    return (
        <div className="bg-gradient-to-br from-primary-light to-secondary p-6 rounded-b-[2.5rem] text-white shadow-lg mb-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-50">
                <Palette size={24} />
            </div>

            <div className="flex justify-between items-center mb-4">
                <Link
                    to="/"
                    className="inline-flex items-center text-white/80 hover:text-white transition-colors"
                    onClick={(e) => e.stopPropagation()}
                >
                    <ArrowLeft size={16} className="mr-1" />
                    <span className="text-sm font-medium">我的旅程</span>
                </Link>

                <div className="flex space-x-2">
                    {onEdit && (
                        <button
                            onClick={onEdit}
                            className="inline-flex items-center bg-white/20 hover:bg-white/30 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                        >
                            <Edit2 size={14} className="mr-1.5" />
                            編輯
                        </button>
                    )}
                    <Link
                        to={`/share/${trip.id}`}
                        className="inline-flex items-center bg-white/20 hover:bg-white/30 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-medium transition-colors"
                    >
                        <Share2 size={14} className="mr-1.5" />
                        分享
                    </Link>
                </div>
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
                    {trip.country === 'United Kingdom' && '🇬🇧'}
                </div>
            </div>
        </div>
    );
};

export default TripHeader;
