import React from 'react';
import { Coins } from 'lucide-react';

interface ExpenseSummaryProps {
    total: number;
    currency: string;
}

const ExpenseSummary: React.FC<ExpenseSummaryProps> = ({ total, currency }) => {
    return (
        <div className="bg-white rounded-2xl p-6 shadow-sm border-2 border-secondary/20 mb-6 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-secondary"></div>
            <div className="flex items-center justify-center mb-2 text-secondary font-bold">
                <Coins className="w-5 h-5 mr-2" />
                <span>記帳本 ({currency})</span>
            </div>
            <div className="text-4xl font-bold text-red-500 mb-1">
                ¥ {total.toLocaleString()}
            </div>
            <div className="text-gray-400 text-sm">Total Expenses</div>
        </div>
    );
};

export default ExpenseSummary;
