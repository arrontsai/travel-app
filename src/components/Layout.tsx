import React from 'react';
import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import OfflineIndicator from './OfflineIndicator';
import InstallPrompt from './InstallPrompt';

const Layout: React.FC = () => {
    return (
        <div className="min-h-screen bg-gray-50 pb-20">
            <OfflineIndicator />
            <InstallPrompt />
            <div className="max-w-md mx-auto min-h-screen bg-white shadow-xl relative">
                <Outlet />
                <BottomNav />
            </div>
        </div>
    );
};

export default Layout;
