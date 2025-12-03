import React, { useState } from 'react';
import { Plus } from 'lucide-react';

interface ExpenseFormProps {
    onAddExpense: (item: string, amount: number, day: string) => void;
}

const ExpenseForm: React.FC<ExpenseFormProps> = ({ onAddExpense }) => {
    const [item, setItem] = useState('');
    const [amount, setAmount] = useState('');
    const [day, setDay] = useState('DAY1');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (item && amount) {
            onAddExpense(item, parseInt(amount), day);
            setItem('');
            setAmount('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="flex space-x-3">
                <select
                    value={day}
                    onChange={(e) => setDay(e.target.value)}
                    className="w-1/3 p-3 rounded-xl border border-gray-200 bg-white focus:outline-none focus:ring-2 focus:ring-secondary/50"
                >
                    <option value="DAY1">DAY1</option>
                    <option value="DAY2">DAY2</option>
                    <option value="DAY3">DAY3</option>
                </select>
                <input
                    type="number"
                    placeholder="Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-2/3 p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary/50"
                />
            </div>
            <input
                type="text"
                placeholder="Item (e.g. Ramen)"
                value={item}
                onChange={(e) => setItem(e.target.value)}
                className="w-full p-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-secondary/50"
            />
            <button
                type="submit"
                className="w-full bg-secondary text-white py-3 rounded-xl font-bold flex items-center justify-center hover:bg-blue-600 transition-colors shadow-lg shadow-blue-200"
            >
                <Plus className="w-5 h-5 mr-2" />
                記錄花費
            </button>
        </form>
    );
};

export default ExpenseForm;
