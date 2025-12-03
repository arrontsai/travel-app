import React, { useState, useEffect } from 'react';
import { WifiOff } from 'lucide-react';

const OfflineIndicator: React.FC = () => {
    const [isOnline, setIsOnline] = useState(navigator.onLine);
    const [show, setShow] = useState(false);

    useEffect(() => {
        const handleOnline = () => {
            setIsOnline(true);
            // Show "Back Online" briefly then hide
            setShow(true);
            setTimeout(() => setShow(false), 3000);
        };

        const handleOffline = () => {
            setIsOnline(false);
            setShow(true);
        };

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    if (!show && isOnline) return null;

    return (
        <div
            className={`fixed bottom-20 left-1/2 -translate-x-1/2 z-50 transition-all duration-300 transform ${show ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
        >
            <div className={`flex items-center px-4 py-2 rounded-full shadow-lg backdrop-blur-sm ${isOnline
                    ? 'bg-green-500/90 text-white'
                    : 'bg-gray-800/90 text-white'
                }`}>
                {isOnline ? (
                    <span className="text-sm font-medium">已恢復連線</span>
                ) : (
                    <>
                        <WifiOff size={16} className="mr-2" />
                        <span className="text-sm font-medium">目前為離線模式</span>
                    </>
                )}
            </div>
        </div>
    );
};

export default OfflineIndicator;
