import React from 'react';
import { MapPin, Link as LinkIcon, AlertTriangle } from 'lucide-react';

interface ActivityCardProps {
    time: string;
    title: string;
    description?: string;
    note?: string;
    locationLink?: string;
    infoLink?: string;
}

const ActivityCard: React.FC<ActivityCardProps> = ({
    time,
    title,
    description,
    note,
    locationLink,
    infoLink,
}) => {
    return (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
            <div className="flex items-center mb-3">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-lg text-sm font-bold mr-3">
                    {time}
                </span>
                <h3 className="text-lg font-bold text-gray-800">{title}</h3>
            </div>

            {description && (
                <div className="bg-gray-50 rounded-xl p-4 mb-3 text-gray-600 text-sm leading-relaxed">
                    {description}
                </div>
            )}

            {note && (
                <div className="bg-red-50 border-l-4 border-red-400 p-3 mb-4 rounded-r-lg flex items-start">
                    <AlertTriangle className="text-red-500 w-4 h-4 mt-0.5 mr-2 flex-shrink-0" />
                    <span className="text-red-600 text-sm font-medium">Note: {note}</span>
                </div>
            )}

            <div className="flex space-x-3">
                {locationLink && (
                    <a
                        href={locationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-secondary text-white py-2 rounded-xl flex items-center justify-center text-sm font-medium hover:bg-blue-600 transition-colors"
                    >
                        <MapPin className="w-4 h-4 mr-1.5" />
                        導航
                    </a>
                )}
                {infoLink && (
                    <a
                        href={infoLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 bg-secondary text-white py-2 rounded-xl flex items-center justify-center text-sm font-medium hover:bg-blue-600 transition-colors"
                    >
                        <LinkIcon className="w-4 h-4 mr-1.5" />
                        資訊
                    </a>
                )}
            </div>
        </div>
    );
};

export default ActivityCard;
