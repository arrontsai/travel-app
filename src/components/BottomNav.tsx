import React from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { Calendar, Wallet, CheckSquare, MoreHorizontal } from 'lucide-react';
import { clsx } from 'clsx';

const BottomNav: React.FC = () => {
    const { tripId } = useParams<{ tripId: string }>();

    const navItems = [
        { to: `/trip/${tripId}/itinerary`, icon: Calendar, label: '行程' },
        { to: `/trip/${tripId}/accounting`, icon: Wallet, label: '記帳' },
        { to: `/trip/${tripId}/preparation`, icon: CheckSquare, label: '準備' },
        { to: `/trip/${tripId}/tools`, icon: MoreHorizontal, label: '其他' },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe">
            <div className="flex justify-around items-center h-16 max-w-md mx-auto">
                {navItems.map(({ to, icon: Icon, label }) => (
                    <NavLink
                        key={to}
                        to={to}
                        className={({ isActive }) =>
                            clsx(
                                'flex flex-col items-center justify-center w-full h-full space-y-1',
                                isActive ? 'text-primary' : 'text-gray-400 hover:text-gray-600'
                            )
                        }
                    >
                        <Icon size={24} />
                        <span className="text-xs font-medium">{label}</span>
                    </NavLink>
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;
