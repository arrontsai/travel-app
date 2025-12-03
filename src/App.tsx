import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import TripListPage from './pages/TripListPage';
import SharePage from './pages/SharePage';
import ItineraryPage from './pages/ItineraryPage';
import AccountingPage from './pages/AccountingPage';
import PreparationPage from './pages/PreparationPage';
import ToolsPage from './pages/ToolsPage';
import { TripProvider } from './context/TripContext';

const App: React.FC = () => {
  return (
    <TripProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TripListPage />} />
          <Route path="/share/:tripId" element={<SharePage />} />

          <Route path="/trip/:tripId" element={<Layout />}>
            <Route index element={<Navigate to="itinerary" replace />} />
            <Route path="itinerary" element={<ItineraryPage />} />
            <Route path="accounting" element={<AccountingPage />} />
            <Route path="preparation" element={<PreparationPage />} />
            <Route path="tools" element={<ToolsPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TripProvider>
  );
};

export default App;
