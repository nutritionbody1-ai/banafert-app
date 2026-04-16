/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import Scan from './components/Scan';
import Results from './components/Results';
import Shop from './components/Shop';
import History from './components/History';
import OrderDetails from './components/OrderDetails';
import Profile from './components/Profile';
import Subscription from './components/Subscription';
import Calendar from './components/Calendar';
import Trainings from './components/Trainings';
import TrainingSlots from './components/TrainingSlots';
import BookingForm from './components/BookingForm';
import MyTrainings from './components/MyTrainings';
import Layout from './components/Layout';
import { ErrorBoundary } from './components/ErrorBoundary';
import { LanguageProvider } from './lib/LanguageContext';
import { NotificationProvider } from './lib/NotificationContext';
import { UserProvider } from './lib/UserContext';

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <NotificationProvider>
          <UserProvider>
            <Router>
              <div className="mobile-container">
                <Routes>
                  <Route element={<Layout />}>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/scan" element={<Scan />} />
                    <Route path="/results" element={<Results />} />
                    <Route path="/shop" element={<Shop />} />
                    <Route path="/history" element={<History />} />
                    <Route path="/order/:id" element={<OrderDetails />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/subscription" element={<Subscription />} />
                    <Route path="/calendar" element={<Calendar />} />
                    <Route path="/trainings" element={<Trainings />} />
                    <Route path="/trainings/:id/slots" element={<TrainingSlots />} />
                    <Route path="/trainings/book/:slotId" element={<BookingForm />} />
                    <Route path="/my-trainings" element={<MyTrainings />} />
                  </Route>
                </Routes>
              </div>
            </Router>
          </UserProvider>
        </NotificationProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}

