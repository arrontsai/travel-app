import React, { useState, useEffect } from 'react';
import { X, Save, Trash2 } from 'lucide-react';
import { type Activity } from '../context/TripContext';

interface EditActivityModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (activity: Activity) => void;
    onDelete?: (id: string) => void;
    initialData?: Activity;
}

const EditActivityModal: React.FC<EditActivityModalProps> = ({
    isOpen,
    onClose,
    onSave,
    onDelete,
    initialData,
}) => {
    const [formData, setFormData] = useState<Activity>({
        id: '',
        time: '',
        title: '',
        description: '',
        note: '',
        locationLink: '',
        infoLink: '',
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                id: Date.now().toString(),
                time: '',
                title: '',
                description: '',
                note: '',
                locationLink: '',
                infoLink: '',
            });
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-xl">
                <div className="flex justify-between items-center p-4 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-800">
                        {initialData ? '編輯行程' : '新增行程'}
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                        <div className="col-span-1">
                            <label className="block text-sm font-medium text-gray-700 mb-1">時間</label>
                            <input
                                type="time"
                                name="time"
                                value={formData.time}
                                onChange={handleChange}
                                className="w-full p-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none"
                                required
                            />
                        </div>
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-700 mb-1">標題</label>
                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="行程名稱"
                                className="w-full p-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">描述</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="詳細內容..."
                            className="w-full p-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none h-24 resize-none"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">備註 (Note)</label>
                        <input
                            type="text"
                            name="note"
                            value={formData.note}
                            onChange={handleChange}
                            placeholder="重要提醒"
                            className="w-full p-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none bg-red-50 text-red-600 placeholder-red-300"
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">導航連結</label>
                            <input
                                type="url"
                                name="locationLink"
                                value={formData.locationLink}
                                onChange={handleChange}
                                placeholder="Google Maps URL"
                                className="w-full p-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">資訊連結</label>
                            <input
                                type="url"
                                name="infoLink"
                                value={formData.infoLink}
                                onChange={handleChange}
                                placeholder="Website URL"
                                className="w-full p-2 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none text-sm"
                            />
                        </div>
                    </div>

                    <div className="flex space-x-3 pt-4">
                        {initialData && onDelete && (
                            <button
                                type="button"
                                onClick={() => {
                                    if (confirm('確定要刪除此行程嗎？')) {
                                        onDelete(initialData.id);
                                        onClose();
                                    }
                                }}
                                className="flex-1 bg-red-50 text-red-500 py-3 rounded-xl font-bold flex items-center justify-center hover:bg-red-100 transition-colors"
                            >
                                <Trash2 className="w-5 h-5 mr-2" />
                                刪除
                            </button>
                        )}
                        <button
                            type="submit"
                            className="flex-1 bg-primary text-white py-3 rounded-xl font-bold flex items-center justify-center hover:bg-primary-light transition-colors shadow-lg shadow-primary/30"
                        >
                            <Save className="w-5 h-5 mr-2" />
                            儲存
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditActivityModal;
