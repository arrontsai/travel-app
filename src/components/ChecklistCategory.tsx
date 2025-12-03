import React, { useState } from 'react';
import { Check, Plus, Edit2, Trash2, X } from 'lucide-react';
import { clsx } from 'clsx';

export interface ChecklistItem {
    id: string;
    label: string;
    checked: boolean;
}

interface ChecklistCategoryProps {
    title: string;
    items: ChecklistItem[];
    onToggle: (id: string) => void;
    onAddItem?: (label: string) => void;
    onDeleteItem?: (id: string) => void;
    onEditItem?: (id: string, newLabel: string) => void;
}

const ChecklistCategory: React.FC<ChecklistCategoryProps> = ({
    title,
    items,
    onToggle,
    onAddItem,
    onDeleteItem,
    onEditItem
}) => {
    const [isAddingItem, setIsAddingItem] = useState(false);
    const [newItemLabel, setNewItemLabel] = useState('');
    const [editingItemId, setEditingItemId] = useState<string | null>(null);
    const [editingItemLabel, setEditingItemLabel] = useState('');

    const checkedCount = items.filter((item) => item.checked).length;
    const totalCount = items.length;

    const handleAddItem = () => {
        if (!newItemLabel.trim() || !onAddItem) return;
        onAddItem(newItemLabel.trim());
        setNewItemLabel('');
        setIsAddingItem(false);
    };

    const handleEditItem = (id: string) => {
        if (!editingItemLabel.trim() || !onEditItem) return;
        onEditItem(id, editingItemLabel.trim());
        setEditingItemId(null);
    };

    return (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-4">
            <div className="flex justify-between items-center mb-4 border-b border-dashed border-gray-200 pb-3">
                <h3 className="text-lg font-bold text-primary">{title}</h3>
                <span className="bg-gray-100 text-gray-500 text-xs font-bold px-2 py-1 rounded-md">
                    {checkedCount} / {totalCount}
                </span>
            </div>
            <div className="space-y-3">
                {items.map((item) => (
                    <div key={item.id} className="flex items-center group">
                        {editingItemId === item.id ? (
                            <>
                                <input
                                    type="text"
                                    value={editingItemLabel}
                                    onChange={(e) => setEditingItemLabel(e.target.value)}
                                    className="flex-1 p-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none text-sm"
                                    autoFocus
                                />
                                <button
                                    onClick={() => handleEditItem(item.id)}
                                    className="ml-2 p-1.5 bg-primary text-white rounded-lg hover:bg-primary-light"
                                >
                                    <Check size={14} />
                                </button>
                                <button
                                    onClick={() => setEditingItemId(null)}
                                    className="ml-1 p-1.5 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300"
                                >
                                    <X size={14} />
                                </button>
                            </>
                        ) : (
                            <>
                                <div
                                    onClick={() => onToggle(item.id)}
                                    className="flex items-center flex-1 cursor-pointer"
                                >
                                    <div
                                        className={clsx(
                                            'w-6 h-6 rounded-md border-2 flex items-center justify-center mr-3 transition-colors',
                                            item.checked
                                                ? 'bg-primary border-primary'
                                                : 'border-gray-300 group-hover:border-primary/50'
                                        )}
                                    >
                                        {item.checked && <Check className="w-4 h-4 text-white" />}
                                    </div>
                                    <span
                                        className={clsx(
                                            'text-sm font-medium transition-colors',
                                            item.checked ? 'text-gray-400 line-through' : 'text-gray-700'
                                        )}
                                    >
                                        {item.label}
                                    </span>
                                </div>
                                {onEditItem && onDeleteItem && (
                                    <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button
                                            onClick={() => {
                                                setEditingItemId(item.id);
                                                setEditingItemLabel(item.label);
                                            }}
                                            className="p-1.5 text-gray-400 hover:text-primary"
                                        >
                                            <Edit2 size={14} />
                                        </button>
                                        <button
                                            onClick={() => onDeleteItem(item.id)}
                                            className="p-1.5 text-gray-400 hover:text-red-500"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                ))}

                {/* Add Item Section */}
                {onAddItem && (
                    isAddingItem ? (
                        <div className="flex items-center space-x-2 pt-2">
                            <input
                                type="text"
                                value={newItemLabel}
                                onChange={(e) => setNewItemLabel(e.target.value)}
                                placeholder="新項目名稱"
                                className="flex-1 p-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none text-sm"
                                autoFocus
                                onKeyPress={(e) => e.key === 'Enter' && handleAddItem()}
                            />
                            <button
                                onClick={handleAddItem}
                                className="p-2 bg-primary text-white rounded-lg hover:bg-primary-light"
                            >
                                <Check size={14} />
                            </button>
                            <button
                                onClick={() => {
                                    setIsAddingItem(false);
                                    setNewItemLabel('');
                                }}
                                className="p-2 bg-gray-200 text-gray-600 rounded-lg hover:bg-gray-300"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    ) : (
                        <button
                            onClick={() => setIsAddingItem(true)}
                            className="w-full py-2 border border-dashed border-gray-300 rounded-lg text-gray-400 text-sm font-medium flex items-center justify-center hover:border-primary hover:text-primary hover:bg-primary/5 transition-all mt-2"
                        >
                            <Plus className="mr-1" size={14} />
                            新增項目
                        </button>
                    )
                )}
            </div>
        </div>
    );
};

export default ChecklistCategory;
