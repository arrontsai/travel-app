import React, { useState, useEffect } from 'react';
import { ChevronDown, X, Plus } from 'lucide-react';
import { useParams, Navigate } from 'react-router-dom';
import TripHeader from '../components/TripHeader';
import { useTrip } from '../context/TripContext';

// Currency list with default exchange rates (relative to 1000 TWD)
const CURRENCIES = [
    { code: 'JPY', name: '日幣', rate: 4.5 },      // 1000 TWD = 4500 JPY
    { code: 'TWD', name: '台幣', rate: 1 },        // 1000 TWD = 1000 TWD
    { code: 'USD', name: '美金', rate: 0.031 },    // 1000 TWD = 31 USD
    { code: 'KRW', name: '韓元', rate: 42 },       // 1000 TWD = 42000 KRW
    { code: 'THB', name: '泰銖', rate: 1.1 },      // 1000 TWD = 1100 THB
    { code: 'VND', name: '越南盾', rate: 780 },    // 1000 TWD = 780000 VND
    { code: 'EUR', name: '歐元', rate: 0.029 },    // 1000 TWD = 29 EUR
    { code: 'GBP', name: '英鎊', rate: 0.025 },    // 1000 TWD = 25 GBP
    { code: 'SGD', name: '新加坡幣', rate: 0.042 }, // 1000 TWD = 42 SGD
    { code: 'HKD', name: '港幣', rate: 0.24 },     // 1000 TWD = 240 HKD
    { code: 'CNY', name: '人民幣', rate: 0.22 },    // 1000 TWD = 220 CNY
];

const AccountingPage: React.FC = () => {
    const { tripId } = useParams<{ tripId: string }>();
    const { getTrip, updateTrip } = useTrip();
    const trip = getTrip(tripId || '');

    // Get default rate for current currency
    const getDefaultRate = (currencyCode: string) => {
        const currency = CURRENCIES.find(c => c.code === currencyCode);
        return currency ? currency.rate : 0.031; // Default to USD rate
    };

    const [exchangeRate, setExchangeRate] = useState(getDefaultRate(trip?.currency || 'JPY'));
    const [showCurrencyPicker, setShowCurrencyPicker] = useState(false);
    const [newExpenseItem, setNewExpenseItem] = useState('');
    const [newExpenseAmount, setNewExpenseAmount] = useState('');
    const [newExpenseDay, setNewExpenseDay] = useState('day1');

    // Update exchange rate when trip currency changes
    useEffect(() => {
        if (trip) {
            setExchangeRate(getDefaultRate(trip.currency));
        }
    }, [trip?.id]); // Only run when trip changes

    if (!trip) {
        return <Navigate to="/" replace />;
    }

    const handleCurrencyChange = (newCurrency: string) => {
        updateTrip({ ...trip, currency: newCurrency });
        // Set default exchange rate for the new currency
        setExchangeRate(getDefaultRate(newCurrency));
        setShowCurrencyPicker(false);
    };

    const handleAddExpense = () => {
        if (!newExpenseItem || !newExpenseAmount) return;

        const newExpense = {
            id: Date.now(),
            item: newExpenseItem,
            amount: parseFloat(newExpenseAmount),
            day: newExpenseDay,
        };
        updateTrip({ ...trip, expenses: [...trip.expenses, newExpense] });
        setNewExpenseItem('');
        setNewExpenseAmount('');
        setNewExpenseDay('day1');
    };

    const handleDeleteExpense = (id: number) => {
        if (!confirm('確定要刪除此筆支出嗎？')) return;
        updateTrip({ ...trip, expenses: trip.expenses.filter(e => e.id !== id) });
    };

    const totalExpenses = trip.expenses.reduce((sum, expense) => sum + expense.amount, 0);
    const convertedTotal = Math.round((totalExpenses / 1000) * (exchangeRate * 1000));

    // Group expenses by day
    const expensesByDay = trip.expenses.reduce((acc, expense) => {
        const day = expense.day;
        if (!acc[day]) {
            acc[day] = [];
        }
        acc[day].push(expense);
        return acc;
    }, {} as Record<string, typeof trip.expenses>);

    // Get days in order
    const orderedDays = Object.keys(trip.itinerary).map(day => day.toLowerCase().replace(' ', ''));

    return (
        <div className="min-h-screen bg-gray-50 pb-24">
            <TripHeader trip={trip} />

            {/* Content */}
            <div className="px-4">
                {/* Total Section */}
                <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl p-6 shadow-sm border-2 border-primary/20 mb-6">
                    <div className="flex items-center mb-2">
                        <span className="text-2xl mr-2">💰</span>
                        <h3 className="text-gray-600 font-bold">記帳本 ({trip.currency})</h3>
                    </div>
                    <div className="text-5xl font-bold text-pink-500 mb-2">
                        {trip.currency === 'JPY' && '¥'}{trip.currency === 'TWD' && 'NT$'}{trip.currency === 'USD' && '$'}
                        {convertedTotal.toLocaleString()}
                    </div>
                    <div className="text-sm text-gray-500">Total Expenses</div>
                </div>

                {/* Exchange Rate Section */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-gray-500 font-bold text-sm tracking-wider">EXCHANGE RATE</h3>
                        <button
                            onClick={() => setShowCurrencyPicker(!showCurrencyPicker)}
                            className="flex items-center text-sm font-bold text-gray-800 hover:text-primary transition-colors"
                        >
                            {trip.currency} <ChevronDown className="w-4 h-4 ml-1" />
                        </button>
                    </div>

                    {showCurrencyPicker && (
                        <div className="mb-4 grid grid-cols-3 gap-2">
                            {CURRENCIES.map(curr => (
                                <button
                                    key={curr.code}
                                    onClick={() => handleCurrencyChange(curr.code)}
                                    className={`px-2 py-2 rounded-lg text-xs font-medium transition-colors ${trip.currency === curr.code
                                        ? 'bg-primary text-white'
                                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                >
                                    <div className="font-bold">{curr.code}</div>
                                    <div className="text-[10px] opacity-75">{curr.name}</div>
                                </button>
                            ))}
                        </div>
                    )}

                    <div className="flex items-center justify-center space-x-4">
                        <div className="text-center">
                            <input
                                type="number"
                                value="1000"
                                readOnly
                                className="text-3xl font-bold text-gray-800 text-center w-28 bg-transparent"
                            />
                            <div className="text-xs text-gray-400 mt-1">TWD</div>
                            <div className="h-0.5 w-full bg-gray-200 mt-2"></div>
                        </div>
                        <div className="text-gray-300 text-2xl font-light">/</div>
                        <div className="text-center">
                            <input
                                type="number"
                                value={Math.round(exchangeRate * 1000)}
                                onChange={(e) => setExchangeRate(parseFloat(e.target.value) / 1000 || 1)}
                                className="text-3xl font-bold text-gray-800 text-center w-28 bg-transparent border-b-2 border-gray-200 focus:border-primary outline-none"
                            />
                            <div className="text-xs text-gray-400 mt-1">{trip.currency}</div>
                        </div>
                    </div>
                </div>

                {/* Add Expense Form */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
                    <div className="space-y-3">
                        <select
                            value={newExpenseDay}
                            onChange={(e) => setNewExpenseDay(e.target.value)}
                            className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none font-medium"
                        >
                            {Object.keys(trip.itinerary).map(day => (
                                <option key={day} value={day.toLowerCase().replace(' ', '')}>{day}</option>
                            ))}
                        </select>
                        <div className="flex space-x-3">
                            <input
                                type="number"
                                value={newExpenseAmount}
                                onChange={(e) => setNewExpenseAmount(e.target.value)}
                                placeholder="Amount"
                                className="w-32 p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none text-right font-medium"
                            />
                            <input
                                type="text"
                                value={newExpenseItem}
                                onChange={(e) => setNewExpenseItem(e.target.value)}
                                placeholder="Item (e.g. Ramen)"
                                className="flex-1 p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/50 outline-none"
                            />
                        </div>
                        <button
                            onClick={handleAddExpense}
                            className="w-full bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-light transition-colors flex items-center justify-center"
                        >
                            <Plus className="w-5 h-5 mr-2" />
                            記錄花費
                        </button>
                    </div>
                </div>

                {/* Expense List Grouped by Day */}
                <div className="space-y-6">
                    {orderedDays.map(day => {
                        const dayExpenses = expensesByDay[day] || [];
                        if (dayExpenses.length === 0) return null;

                        const dayTotal = dayExpenses.reduce((sum, exp) => sum + exp.amount, 0);
                        const dayLabel = Object.keys(trip.itinerary).find(
                            d => d.toLowerCase().replace(' ', '') === day
                        ) || day;

                        return (
                            <div key={day} className="space-y-3">
                                {/* Day Header */}
                                <div className="flex items-center justify-between px-4 py-2 bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl border-l-4 border-primary">
                                    <h3 className="font-bold text-gray-700 text-sm uppercase tracking-wide">{dayLabel}</h3>
                                    <span className="text-sm font-bold text-gray-600">
                                        小計: {dayTotal.toLocaleString()} TWD
                                    </span>
                                </div>

                                {/* Day Expenses */}
                                {dayExpenses.map((expense) => (
                                    <div key={expense.id} className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-center justify-between ml-2">
                                        <div className="flex-1">
                                            <div className="text-2xl font-bold text-gray-800">{expense.item || expense.amount}</div>
                                            <div className="text-xs text-gray-400">{dayLabel}</div>
                                        </div>
                                        <div className="text-right flex-1">
                                            <div className="text-2xl font-bold text-gray-800">− {expense.amount}</div>
                                        </div>
                                        <button
                                            onClick={() => handleDeleteExpense(expense.id)}
                                            className="ml-4 text-gray-300 hover:text-red-500 p-2"
                                        >
                                            <X size={18} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default AccountingPage;
