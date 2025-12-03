import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// --- Types ---

export interface Activity {
    id: string;
    time: string;
    title: string;
    description?: string;
    note?: string;
    locationLink?: string;
    infoLink?: string;
}

export interface Expense {
    id: number;
    item: string;
    amount: number;
    day: string;
}

export interface ChecklistItem {
    id: string;
    label: string;
    checked: boolean;
}

export interface ChecklistCategoryData {
    id: string;
    title: string;
    items: ChecklistItem[];
}

export interface Trip {
    id: string;
    title: string;
    subtitle?: string;
    dateRange: string;
    country: string;
    currency: string;
    weatherLocation: string;
    coverImage?: string; // URL or placeholder
    itinerary: Record<string, Activity[]>; // Keyed by "DAY 1", "DAY 2", etc.
    expenses: Expense[];
    checklist: ChecklistCategoryData[];
}

interface TripContextType {
    trips: Trip[];
    addTrip: (trip: Trip) => void;
    updateTrip: (trip: Trip) => void;
    deleteTrip: (id: string) => void;
    getTrip: (id: string) => Trip | undefined;
}

// --- Initial Data (for demo) ---

const initialChecklist: ChecklistCategoryData[] = [
    {
        id: 'clothing',
        title: '衣物類',
        items: [
            { id: 'c1', label: '換洗衣物 (4套)', checked: true },
            { id: 'c2', label: '睡衣 / 貼身衣物', checked: true },
            { id: 'c3', label: '好走的鞋子', checked: false },
        ],
    },
    {
        id: 'electronics',
        title: '電子類',
        items: [
            { id: 'e1', label: '萬用轉接頭 / 充電器', checked: false },
            { id: 'e2', label: '行動電源', checked: false },
        ],
    },
    {
        id: 'medicine',
        title: '藥品類',
        items: [
            { id: 'm1', label: '胃藥 / 感冒藥 / OK繃', checked: false },
        ],
    },
];

const demoTrip: Trip = {
    id: 'demo-1',
    title: '測試旅遊網頁',
    subtitle: '測試旅遊網頁副標題',
    dateRange: '2026.01.01–01.15',
    country: 'Japan',
    currency: 'JPY',
    weatherLocation: 'Tokyo',
    itinerary: {
        'DAY 1': [
            {
                id: 'a1',
                time: '10:30',
                title: '抵達關西機場',
                description: '辦理入境手續、領取周遊券',
                note: '記得填寫入境卡',
                locationLink: 'https://maps.google.com',
                infoLink: 'https://google.com',
            },
            {
                id: 'a2',
                time: '13:00',
                title: '臨空城 Outlet',
                description: '午餐與購物行程',
                note: '先去服務台領優惠券',
                locationLink: 'https://maps.google.com',
                infoLink: 'https://google.com',
            },
        ],
        'DAY 2': [
            {
                id: 'a3',
                time: '09:00',
                title: '環球影城',
                description: '全日遊玩',
                note: '記得買快速通關',
                locationLink: 'https://maps.google.com',
                infoLink: 'https://google.com',
            },
        ],
        'DAY 3': [
            {
                id: 'a4',
                time: '10:00',
                title: '清水寺',
                description: '參觀古蹟',
                locationLink: 'https://maps.google.com',
            },
        ],
    },
    expenses: [
        { id: 1, item: 'Ramen', amount: 1200, day: 'DAY 1' },
        { id: 2, item: 'Train Ticket', amount: 2500, day: 'DAY 1' },
    ],
    checklist: initialChecklist,
};

// --- Context ---

const TripContext = createContext<TripContextType | undefined>(undefined);

export const TripProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [trips, setTrips] = useState<Trip[]>(() => {
        const saved = localStorage.getItem('travel-app-trips');
        return saved ? JSON.parse(saved) : [demoTrip];
    });

    useEffect(() => {
        localStorage.setItem('travel-app-trips', JSON.stringify(trips));
    }, [trips]);

    const addTrip = (trip: Trip) => {
        setTrips([...trips, trip]);
    };

    const updateTrip = (updatedTrip: Trip) => {
        setTrips(trips.map((t) => (t.id === updatedTrip.id ? updatedTrip : t)));
    };

    const deleteTrip = (id: string) => {
        setTrips(trips.filter((t) => t.id !== id));
    };

    const getTrip = (id: string) => {
        return trips.find((t) => t.id === id);
    };

    return (
        <TripContext.Provider value={{ trips, addTrip, updateTrip, deleteTrip, getTrip }}>
            {children}
        </TripContext.Provider>
    );
};

export const useTrip = () => {
    const context = useContext(TripContext);
    if (context === undefined) {
        throw new Error('useTrip must be used within a TripProvider');
    }
    return context;
};
