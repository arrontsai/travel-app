import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { type Trip } from '../context/TripContext';

interface EditTripModalProps {
    isOpen: boolean;
    onClose: () => void;
    trip: Trip;
    onSave: (updates: Partial<Trip>) => void;
}

const EditTripModal: React.FC<EditTripModalProps> = ({ isOpen, onClose, trip, onSave }) => {
    const [title, setTitle] = useState(trip.title);
    const [subtitle, setSubtitle] = useState(trip.subtitle || '');
    const [dateRange, setDateRange] = useState(trip.dateRange);

    if (!isOpen) return null;

    const handleSave = () => {
        onSave({ title, subtitle, dateRange });
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
            <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">編輯行程</h2>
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
                            行程名稱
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
                            旅遊日期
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
                            onClick={handleSave}
                            className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-light transition-colors flex items-center justify-center"
                        >
                            <Check className="mr-2" size={18} />
                            儲存
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EditTripModal;
