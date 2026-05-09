import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'sonner';
import { JournalProvider } from './context/JournalContext';
import { BottomNav } from './components/BottomNav';
import { AddJournal } from './pages/AddJournal';
import { Journals } from './pages/Journals';
import { Breathing } from './pages/Breathing';
import { Meditations } from './pages/Meditations';
import { Profile } from './pages/Profile';
export function App() {
  return (
    <JournalProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gradient-to-br from-cream to-sage/10" dir="rtl">
          {/* Mobile-first container with desktop centering */}
          <div className="min-h-screen md:flex md:items-center md:justify-center md:py-8">
            <div className="w-full md:max-w-md md:h-[800px] bg-white md:rounded-3xl md:shadow-2xl md:overflow-hidden flex flex-col">
              <main className="flex-1 overflow-hidden flex flex-col">
                <Routes>
                  <Route path="/" element={<Navigate to="/add" replace />} />
                  <Route path="/add" element={<AddJournal />} />
                  <Route path="/journals" element={<Journals />} />
                  <Route path="/breathing" element={<Breathing />} />
                  <Route path="/meditations" element={<Meditations />} />
                  <Route path="/profile" element={<Profile />} />
                </Routes>
              </main>
              <BottomNav />
            </div>
          </div>
        </div>
        <Toaster position="top-center" richColors />
      </BrowserRouter>
    </JournalProvider>);

}