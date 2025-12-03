import React, { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { Plus, Edit2, Trash2, Check, X } from 'lucide-react';
import ChecklistCategory from '../components/ChecklistCategory';
import TripHeader from '../components/TripHeader';
import { useTrip, type ChecklistCategoryData, type ChecklistItem } from '../context/TripContext';

const PreparationPage: React.FC = () => {
    const { tripId } = useParams<{ tripId: string }>();
    const { getTrip, updateTrip } = useTrip();
    const trip = getTrip(tripId || '');

    const [isAddingCategory, setIsAddingCategory] = useState(false);
    const [newCategoryTitle, setNewCategoryTitle] = useState('');
    const [editingCategoryId, setEditingCategoryId] = useState<string | null>(null);
    const [editingCategoryTitle, setEditingCategoryTitle] = useState('');

    if (!trip) {
        return <Navigate to="/" replace />;
    }

    const handleToggle = (categoryId: string, itemId: string) => {
        const newChecklist = trip.checklist.map((category) => {
            if (category.id === categoryId) {
                return {
                    ...category,
                    items: category.items.map((item) =>
                        item.id === itemId ? { ...item, checked: !item.checked } : item
                    ),
                };
            }
            return category;
        });
        updateTrip({ ...trip, checklist: newChecklist });
    };

    const handleAddCategory = () => {
        if (!newCategoryTitle.trim()) return;

        const newCategory: ChecklistCategoryData = {
            id: Date.now().toString(),
            title: newCategoryTitle,
            items: []
        };

        updateTrip({ ...trip, checklist: [...trip.checklist, newCategory] });
        setNewCategoryTitle('');
        setIsAddingCategory(false);
    };

    const handleDeleteCategory = (categoryId: string) => {
        if (!confirm('確定要刪除此分類嗎？')) return;
        updateTrip({ ...trip, checklist: trip.checklist.filter(c => c.id !== categoryId) });
    };

    const handleEditCategory = (categoryId: string, newTitle: string) => {
        const newChecklist = trip.checklist.map(cat =>
            cat.id === categoryId ? { ...cat, title: newTitle } : cat
        );
        updateTrip({ ...trip, checklist: newChecklist });
        setEditingCategoryId(null);
    };

    const handleAddItem = (categoryId: string, itemLabel: string) => {
        const newChecklist = trip.checklist.map(category => {
            if (category.id === categoryId) {
                const newItem: ChecklistItem = {
                    id: Date.now().toString(),
                    label: itemLabel,
                    checked: false
                };
                return { ...category, items: [...category.items, newItem] };
            }
            return category;
        });
        updateTrip({ ...trip, checklist: newChecklist });
    };

    const handleDeleteItem = (categoryId: string, itemId: string) => {
        const newChecklist = trip.checklist.map(category => {
            if (category.id === categoryId) {
                return { ...category, items: category.items.filter(item => item.id !== itemId) };
            }
            return category;
        });
        updateTrip({ ...trip, checklist: newChecklist });
    };

    const handleEditItem = (categoryId: string, itemId: string, newLabel: string) => {
        const newChecklist = trip.checklist.map(category => {
            if (category.id === categoryId) {
                return {
                    ...category,
                    items: category.items.map(item =>
                        item.id === itemId ? { ...item, label: newLabel } : item
                    )
                };
            }
            return category;
        });
        updateTrip({ ...trip, checklist: newChecklist });
    };

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <TripHeader trip={trip} />

            {/* Content */}
            <div className="px-4">
                {trip.checklist.map((category) => (
                    <div key={category.id} className="mb-6">
                        <div className="flex items-center justify-between mb-3">
                            {editingCategoryId === category.id ? (
                                <div className="flex items-center flex-1 space-x-2">
                                    <input
                                        type="text"
                                        value={editingCategoryTitle}
                                        onChange={(e) => setEditingCategoryTitle(e.target.value)}
                                        className="flex-1 p-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none font-bold"
                                        autoFocus
                                    />
                                    <button
                                        onClick={() => handleEditCategory(category.id, editingCategoryTitle)}
                                        className="p-2 bg-primary text-white rounded-lg hover:bg-primary-light"
                                    >
                                        <Check size={16} />
                                    </button>
                                    <button
                                        onClick={() => setEditingCategoryId(null)}
                                        className="p-2 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300"
                                    >
                                        <X size={16} />
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <h3 className="text-lg font-bold text-gray-800">{category.title}</h3>
                                    <div className="flex space-x-2">
                                        <button
                                            onClick={() => {
                                                setEditingCategoryId(category.id);
                                                setEditingCategoryTitle(category.title);
                                            }}
                                            className="p-2 text-gray-400 hover:text-primary"
                                        >
                                            <Edit2 size={16} />
                                        </button>
                                        <button
                                            onClick={() => handleDeleteCategory(category.id)}
                                            className="p-2 text-gray-400 hover:text-red-500"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>

                        <ChecklistCategory
                            title={category.title}
                            items={category.items}
                            onToggle={(itemId) => handleToggle(category.id, itemId)}
                            onAddItem={(label) => handleAddItem(category.id, label)}
                            onDeleteItem={(itemId) => handleDeleteItem(category.id, itemId)}
                            onEditItem={(itemId, label) => handleEditItem(category.id, itemId, label)}
                        />
                    </div>
                ))}

                {/* Add Category Section */}
                {isAddingCategory ? (
                    <div className="bg-white rounded-2xl p-6 shadow-sm border-2 border-primary mb-6">
                        <h3 className="text-lg font-bold text-gray-800 mb-4">新增分類</h3>
                        <div className="space-y-3">
                            <input
                                type="text"
                                value={newCategoryTitle}
                                onChange={(e) => setNewCategoryTitle(e.target.value)}
                                placeholder="分類名稱 (例如：文件類)"
                                className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none"
                                autoFocus
                            />
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => {
                                        setIsAddingCategory(false);
                                        setNewCategoryTitle('');
                                    }}
                                    className="flex-1 bg-gray-100 text-gray-600 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
                                >
                                    取消
                                </button>
                                <button
                                    onClick={handleAddCategory}
                                    className="flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-light transition-colors"
                                >
                                    確認
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <button
                        onClick={() => setIsAddingCategory(true)}
                        className="w-full py-4 border-2 border-dashed border-gray-300 rounded-2xl text-gray-400 font-bold flex items-center justify-center hover:border-primary hover:text-primary hover:bg-primary/5 transition-all"
                    >
                        <Plus className="mr-2" />
                        新增分類
                    </button>
                )}
            </div>
        </div>
    );
};

export default PreparationPage;
