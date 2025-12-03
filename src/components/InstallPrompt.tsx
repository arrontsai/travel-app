import React, { useState, useEffect } from 'react';
import { Download, X } from 'lucide-react';

// Interface for the BeforeInstallPromptEvent
interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const InstallPrompt: React.FC = () => {
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
    const [showPrompt, setShowPrompt] = useState(false);

    useEffect(() => {
        const handler = (e: Event) => {
            // Prevent the mini-infobar from appearing on mobile
            e.preventDefault();
            // Stash the event so it can be triggered later.
            setDeferredPrompt(e as BeforeInstallPromptEvent);
            // Update UI notify the user they can install the PWA
            setShowPrompt(true);
        };

        window.addEventListener('beforeinstallprompt', handler);

        // Check if already installed
        if (window.matchMedia('(display-mode: standalone)').matches) {
            setShowPrompt(false);
        }

        return () => {
            window.removeEventListener('beforeinstallprompt', handler);
        };
    }, []);

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;

        // Show the install prompt
        deferredPrompt.prompt();

        // Wait for the user to respond to the prompt
        const { outcome } = await deferredPrompt.userChoice;

        if (outcome === 'accepted') {
            console.log('User accepted the install prompt');
        } else {
            console.log('User dismissed the install prompt');
        }

        // We've used the prompt, and can't use it again, throw it away
        setDeferredPrompt(null);
        setShowPrompt(false);
    };

    if (!showPrompt) return null;

    return (
        <div className="fixed bottom-24 left-4 right-4 z-40 animate-fade-in-up">
            <div className="bg-white rounded-2xl p-4 shadow-xl border border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="bg-primary/10 p-2 rounded-xl">
                        <Download className="text-primary" size={24} />
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800">安裝應用程式</h3>
                        <p className="text-xs text-gray-500">獲得更好的離線體驗</p>
                    </div>
                </div>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setShowPrompt(false)}
                        className="p-2 text-gray-400 hover:bg-gray-100 rounded-full"
                    >
                        <X size={20} />
                    </button>
                    <button
                        onClick={handleInstallClick}
                        className="bg-primary text-white px-4 py-2 rounded-xl text-sm font-bold hover:bg-primary-light transition-colors"
                    >
                        安裝
                    </button>
                </div>
            </div>
        </div>
    );
};

export default InstallPrompt;
