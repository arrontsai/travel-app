import React from 'react';
import { clsx } from 'clsx';

interface DayTabsProps {
    days: string[];
    activeDay: string;
    onDayChange: (day: string) => void;
}

const DayTabs: React.FC<DayTabsProps> = ({ days, activeDay, onDayChange }) => {
    return (
        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
            {days.map((day) => (
                <button
                    key={day}
                    onClick={() => onDayChange(day)}
                    className={clsx(
                        'px-6 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors',
                        activeDay === day
                            ? 'bg-primary text-white shadow-md'
                            : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
                    )}
                >
                    {day}
                </button>
            ))}
        </div>
    );
};

export default DayTabs;
